import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock } from "lucide-react";

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = "dpprrm2bc";
const CLOUDINARY_UPLOAD_PRESET = "logo_upload";
const CLOUDINARY_API_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

// Web3Forms configuration
const WEB3FORMS_ACCESS_KEY = "04fd7c41-1d3a-4f8a-90d5-dadb90d2bc2d";
const WEB3FORMS_API_URL = "https://api.web3forms.com/submit";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormDataState {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  logo: File | null;
  logoUrl?: string;
  colors: string;
  services: string[];
  socialLinks: string;
  previousWebsite: string;
}

const SERVICES = [
  "E-commerce",
  "Product/Services",
  "Blog/News Site",
  "Portfolio",
  "Business/Corporate",
  "SaaS/Software",
  "Booking System",
  "Directory/Listing",
  "Community/Forum",
  "Real Estate",
  "Restaurant/Cafe",
  "Medical/Healthcare",
  "Educational",
  "Other",
];

export const DemoModal = ({ isOpen, onClose }: DemoModalProps) => {
  const [formData, setFormData] = useState<FormDataState>({
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    logo: null,
    logoUrl: "",
    colors: "",
    services: [],
    socialLinks: "",
    previousWebsite: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    // Clear submission error when user modifies form
    if (submissionError) {
      setSubmissionError("");
    }
  };

  const handleServiceChange = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: "" }));
    }
    // Clear submission error when user modifies form
    if (submissionError) {
      setSubmissionError("");
    }
  };


  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.colors.trim()) {
      newErrors.colors = "Please enter your color preferences";
    }
    if (formData.services.length === 0) {
      newErrors.services = "Please select at least one service";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const uploadLogoToCloudinary = async (file: File): Promise<string> => {
    const formDataObj = new FormData();
    formDataObj.append("file", file);
    formDataObj.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const response = await fetch(CLOUDINARY_API_URL, {
      method: "POST",
      body: formDataObj,
    });

    if (!response.ok) {
      throw new Error("Failed to upload logo to Cloudinary");
    }

    const data = await response.json();
    return data.secure_url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error field
      const firstErrorField = document.querySelector('[data-error="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        (firstErrorField as HTMLInputElement).focus();
      }
      return;
    }

    try {
      setIsUploading(true);
      let logoUrl = "";

      // Upload logo to Cloudinary if provided
      if (formData.logo) {
        try {
          logoUrl = await uploadLogoToCloudinary(formData.logo);
          console.log("Logo uploaded successfully to Cloudinary:", logoUrl);
        } catch (uploadError) {
          console.error("Logo upload failed:", uploadError);
          setSubmissionError("Failed to upload logo. Please try again.");
          setIsUploading(false);
          return;
        }
      }

      // Send to Web3Forms with logo URL
      const web3FormsData = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: "New Demo Request from " + formData.businessName,
        from_name: formData.ownerName || formData.businessName,
        email: formData.email,
        phone: formData.phone,
        business_name: formData.businessName,
        address: formData.address,
        preferred_colors: formData.colors,
        website_type: formData.services.join(", "),
        social_media_links: formData.socialLinks,
        previous_website: formData.previousWebsite,
      };

      // Add logo URL from Cloudinary if uploaded
      if (logoUrl) {
        (web3FormsData as any).logo_url = logoUrl;
      }

      const response = await fetch(WEB3FORMS_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(web3FormsData),
      });

      console.log("Web3Forms Response Status:", response.status);
      console.log("Web3Forms Response OK:", response.ok);

      if (!response.ok) {
        console.error("Form submission failed:", {
          status: response.status,
          statusText: response.statusText
        });
        setSubmissionError(`Failed to send form (Status: ${response.status}). Please try again.`);
        setIsUploading(false);
        return;
      }

      // Show success message only if submission was successful
      console.log("Form submitted successfully to Web3Forms!");
      setIsUploading(false);
      setSubmitted(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : JSON.stringify(error);
      const userMessage = errorMessage || "Unable to send form. Please check your connection and try again.";
      console.error("Form submission caught error:", {
        errorType: error instanceof Error ? "Error" : typeof error,
        message: errorMessage,
        fullError: JSON.stringify(error)
      });
      setSubmissionError(`Error: ${userMessage}`);
      setIsUploading(false);
    }
  };

  const handleCloseModal = () => {
    setSubmitted(false);
    setErrors({});
    setSubmissionError("");
    onClose();
  };

  // Auto-close modal after success message
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        handleCloseModal();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <Dialog open={isOpen} onOpenChange={handleCloseModal}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1a1827] border-white/10 text-white">
        {!submitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl md:text-3xl text-white">
                Mobile App Development Plans
              </DialogTitle>
              <p className="text-white/80 text-sm mt-2">
                Choose the perfect plan for your app vision
              </p>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Pricing Plans Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Starter Plan */}
                <div className="border border-white/20 rounded-xl p-6 hover:border-brand-purple/50 transition-all">
                  <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                  <p className="text-white/60 text-sm mb-4">Perfect for MVP and prototypes</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-white">$5K</span>
                    <span className="text-white/60 text-sm ml-2">- $8K</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Single platform (iOS or Android)</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Basic UI/UX design</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Core features only</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>2-4 weeks delivery</span>
                    </li>
                  </ul>
                  <Button
                    onClick={handleCloseModal}
                    className="w-full bg-white/10 hover:bg-white/20 text-white"
                  >
                    Learn More
                  </Button>
                </div>

                {/* Growth Plan */}
                <div className="border-2 border-brand-purple rounded-xl p-6 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-purple px-4 py-1 rounded-full">
                    <span className="text-white text-xs font-bold">POPULAR</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Growth</h3>
                  <p className="text-white/60 text-sm mb-4">Most popular for business apps</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-white">$12K</span>
                    <span className="text-white/60 text-sm ml-2">- $18K</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>iOS & Android apps</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Professional UI/UX design</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>API integration & backend</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>4-8 weeks delivery</span>
                    </li>
                  </ul>
                  <Button
                    onClick={handleCloseModal}
                    className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white"
                  >
                    Get Started
                  </Button>
                </div>

                {/* Enterprise Plan */}
                <div className="border border-white/20 rounded-xl p-6 hover:border-brand-purple/50 transition-all">
                  <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                  <p className="text-white/60 text-sm mb-4">For complex, scalable apps</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-white">$25K+</span>
                    <span className="text-white/60 text-sm ml-2">Custom pricing</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Full custom development</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Advanced features & AI/ML</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Dedicated team & support</span>
                    </li>
                    <li className="flex items-start gap-2 text-white/80 text-sm">
                      <span className="text-brand-purple mt-1">✓</span>
                      <span>Timeline negotiable</span>
                    </li>
                  </ul>
                  <Button
                    onClick={handleCloseModal}
                    className="w-full bg-white/10 hover:bg-white/20 text-white"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-white/80 text-sm text-center mb-4">
                  Want to discuss your project? Let's chat!
                </p>
                <Button
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as any).Tawk_API) {
                      (window as any).Tawk_API.toggle();
                    }
                    handleCloseModal();
                  }}
                  className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-semibold py-3"
                >
                  Schedule a Free Consultation
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};
