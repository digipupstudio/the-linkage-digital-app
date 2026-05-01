import { Hero } from "@/components/Hero";
import { FeaturesBar } from "@/components/FeaturesBar";
import { CTASection } from "@/components/CTASection";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Testimonial } from "@/components/Testimonial";
import { DemoModal } from "@/components/DemoModal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 py-4 px-4 md:px-8 shadow-2xl transition-all duration-300">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            {/* Soft glow behind the logo for extra visibility */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/20 blur-2xl rounded-full z-0" />
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F4ffb27d4f35e4624a6cecd10aa541cf5%2F62ee6165da67479497bf70a602d09421?format=webp&width=200"
              alt="The Linkage Digital Logo"
              className="h-8 md:h-12 w-auto object-contain relative z-10"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-brand-purple hover:text-brand-purple transition-colors font-medium">
              {link.label}
            </a>
          ))}
          <Button
            onClick={onOpenModal}
            className="bg-brand-purple hover:bg-brand-purple-dark text-white font-bold rounded-md cursor-pointer"
          >
            View Pricing
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-700 hover:text-gray-900 transition-colors"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 py-4">
          <div className="container mx-auto flex flex-col space-y-4 px-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-brand-purple hover:text-brand-purple transition-colors font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white font-bold rounded-md cursor-pointer"
            >
              View Pricing
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#110816] py-8 sm:py-12 md:py-16 px-4 md:px-8 border-t border-white/5">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
        <div className="space-y-4 sm:space-y-6">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F4ffb27d4f35e4624a6cecd10aa541cf5%2F62ee6165da67479497bf70a602d09421?format=webp&width=200"
            alt="The Linkage Digital Logo"
            className="h-6 sm:h-8 md:h-10 w-auto object-contain"
          />
          <p className="text-white/50 text-xs sm:text-sm leading-relaxed max-w-xs">
            We build stunning iOS and Android apps for startups and businesses that want to scale their digital presence.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 sm:mb-6 text-sm sm:text-base">Services</h4>
          <ul className="space-y-3 sm:space-y-4 text-white/50 text-xs sm:text-sm">
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">iOS Development</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">Android Development</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">Cross-Platform</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">App Design</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 sm:mb-6 text-sm sm:text-base">Company</h4>
          <ul className="space-y-3 sm:space-y-4 text-white/50 text-xs sm:text-sm">
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">Our Portfolio</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-brand-purple-light transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 sm:mb-6 text-sm sm:text-base">Contact</h4>
          <ul className="space-y-3 sm:space-y-4 text-white/50 text-xs sm:text-sm">
            <li>Email: sales@thelinkagedigital.com</li>
            <li>Phone: +15122003815</li>
            <li>Address: 5900 Balcones Drive STE 10429 Austin, TX 78731</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 border-t border-white/5 text-center text-white/30 text-xs">
        &copy; {new Date().getFullYear()} The Linkage Digital. All rights reserved.
      </div>
    </footer>
  );
};

export default function Index() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <FeaturesBar onOpenModal={openModal} />
        <Services id="services" onOpenModal={openModal} />
        <CTASection id="start" onOpenModal={openModal} />
        <Portfolio id="portfolio" />
        <Process id="process" />
        <Testimonial />
        <CTASection id="contact" onOpenModal={openModal} />
      </main>
      <Footer />
      <DemoModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
