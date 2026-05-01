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
                Get Your Free Demo Website
              </DialogTitle>
              <div className="mt-4 p-4 bg-gradient-to-r from-brand-purple/20 to-brand-purple/10 border border-brand-purple/30 rounded-lg flex items-start gap-3">
                <Clock size={20} className="text-brand-purple flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-white">
                    Get Your Demo in Lightning Speed!
                  </p>
                  <p className="text-sm text-white/80">
                    We work fast. You could have your demo website <span className="font-bold text-brand-purple-light">within 1 hour</span>, or at most <span className="font-bold text-brand-purple-light">24 hours</span>. Experience our rapid development firsthand.
                  </p>
                </div>
              </div>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              {/* Error Alert */}
              {submissionError && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 space-y-2">
                  <p className="text-red-400 text-sm font-medium">⚠ {submissionError}</p>
                  <p className="text-red-300 text-xs">
                    Check your browser console (F12) for detailed error information
                  </p>
                </div>
              )}

              {/* Business Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-white">Business Information</h3>

                <div className="space-y-2">
                  <Label className="text-white/80">
                    Business Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    name="businessName"
                    placeholder="Your business name"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    data-error={!!errors.businessName}
                    className={`bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30 ${
                      errors.businessName ? 'border-red-500 border-2' : ''
                    }`}
                  />
                  {errors.businessName && (
                    <p className="text-red-500 text-xs">{errors.businessName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">Owner Name</Label>
                  <Input
                    name="ownerName"
                    placeholder="Your name"
                    value={formData.ownerName}
                    onChange={handleInputChange}
                    className="bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      data-error={!!errors.email}
                      className={`bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30 ${
                        errors.email ? 'border-red-500 border-2' : ''
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/80">
                      Phone <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      data-error={!!errors.phone}
                      className={`bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30 ${
                        errors.phone ? 'border-red-500 border-2' : ''
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">Address</Label>
                  <Input
                    name="address"
                    placeholder="Business address (optional)"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              {/* Design Preferences */}
              <div className="space-y-4">
                <h3 className="font-semibold text-white">Design Preferences</h3>

                <div className="space-y-2">
                  <Label className="text-white/80">Logo Upload</Label>
                  <Input
                    name="logo"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFormData((prev) => ({ ...prev, logo: file }));
                      }
                    }}
                    className="bg-[#2d2b3f] border-white/10 text-white file:text-white/70 file:bg-white/10"
                  />
                  <p className="text-white/50 text-xs">
                    {formData.logo?.name || "No file chosen"}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">
                    Preferred Colors <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    name="colors"
                    placeholder="e.g., Blue, Purple, Modern Dark Blue"
                    value={formData.colors}
                    onChange={handleInputChange}
                    data-error={!!errors.colors}
                    className={`bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30 ${
                      errors.colors ? 'border-red-500 border-2' : ''
                    }`}
                  />
                  {errors.colors && (
                    <p className="text-red-500 text-xs">{errors.colors}</p>
                  )}
                </div>
              </div>

              {/* Services & References */}
              <div className="space-y-4">
                <h3 className="font-semibold text-white">Website Type</h3>

                <div className="space-y-2">
                  <Label className="text-white/80">
                    What type of website do you need?{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <div
                    data-error={!!errors.services}
                    className={`grid grid-cols-2 gap-3 p-3 rounded ${
                      errors.services ? 'border-red-500 border-2 bg-red-500/5' : 'border border-white/10'
                    }`}
                  >
                    {SERVICES.map((service) => (
                      <label
                        key={service}
                        className="flex items-center gap-2 p-2 rounded hover:bg-white/5 cursor-pointer"
                      >
                        <Checkbox
                          checked={formData.services.includes(service)}
                          onCheckedChange={() => handleServiceChange(service)}
                          className="border-white/20 data-[state=checked]:bg-brand-purple data-[state=checked]:border-brand-purple"
                        />
                        <span className="text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                  {errors.services && (
                    <p className="text-red-500 text-xs">{errors.services}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">Social Media Links</Label>
                  <Input
                    name="socialLinks"
                    placeholder="Instagram, Facebook, LinkedIn... (optional)"
                    value={formData.socialLinks}
                    onChange={handleInputChange}
                    className="bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">Previous Website (for reference)</Label>
                  <Input
                    name="previousWebsite"
                    placeholder="https://example.com (optional)"
                    value={formData.previousWebsite}
                    onChange={handleInputChange}
                    className="bg-[#2d2b3f] border-white/10 text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={isUploading}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </Button>
                <div className="flex-1 relative">
                  <Button
                    type="submit"
                    disabled={isUploading}
                    className={`w-full text-white font-semibold transition-all ${
                      isUploading
                        ? 'bg-brand-purple/50 cursor-not-allowed'
                        : Object.keys(errors).length > 0
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-brand-purple hover:bg-brand-purple-dark'
                    }`}
                  >
                    {isUploading
                      ? '⏳ Uploading Logo...'
                      : Object.keys(errors).length > 0
                      ? `⚠ Please Fill Required Fields (${Object.keys(errors).length})`
                      : 'Get My Free Demo'}
                  </Button>
                </div>
              </div>
            </form>
          </>
        ) : (
          <div className="py-12 text-center space-y-6">
            <div className="text-6xl mb-2 animate-bounce">✓</div>
            <DialogTitle className="text-3xl text-white">
              You're All Set!
            </DialogTitle>
            <div className="space-y-3">
              <p className="text-white/90 text-lg">
                Your demo website is being created right now.
              </p>
              <div className="bg-gradient-to-r from-brand-purple/20 to-brand-purple/10 border border-brand-purple/30 rounded-lg p-4 space-y-2">
                <p className="font-bold text-brand-purple-light text-lg">
                  ⚡ Check your email in 1-24 hours
                </p>
                <p className="text-white/80 text-sm">
                  We'll send your demo link to <strong>{formData.email}</strong>
                </p>
                <p className="text-white/60 text-xs">
                  We work lightning fast. You might get it within an hour!
                </p>
              </div>
              <p className="text-white/50 text-sm">
                Don't forget to check your spam folder 📧
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <p className="text-white/80">
                Have questions while you wait?
              </p>
              <Button
                onClick={() => {
                  // Open Tawk.to chat widget
                  if (typeof window !== 'undefined' && (window as any).Tawk_API) {
                    (window as any).Tawk_API.toggle();
                  }
                  handleCloseModal();
                }}
                className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-semibold py-3 rounded-lg transition-all"
              >
                Chat with Our AI Agent
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
