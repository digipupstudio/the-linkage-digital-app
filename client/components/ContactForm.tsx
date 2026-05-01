import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export const ContactForm = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 md:p-8 lg:p-12 rounded-2xl bg-[#2d2b3f] shadow-2xl border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-20 sm:w-24 md:w-32 h-20 sm:h-24 md:h-32 bg-brand-purple/10 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-20 sm:w-24 md:w-32 h-20 sm:h-24 md:h-32 bg-brand-purple/10 blur-3xl -z-10" />

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-white/70 text-xs sm:text-sm font-medium ml-1">Full Name</Label>
            <Input
              placeholder="Full Name"
              className="bg-[#1a1827] border-white/10 text-white placeholder:text-white/30 h-10 sm:h-11 md:h-12 focus:border-brand-purple transition-all text-sm sm:text-base"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white/70 text-xs sm:text-sm font-medium ml-1">Email Address</Label>
            <Input
              type="email"
              placeholder="Email Address"
              className="bg-[#1a1827] border-white/10 text-white placeholder:text-white/30 h-10 sm:h-11 md:h-12 focus:border-brand-purple transition-all text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-white/70 text-xs sm:text-sm font-medium ml-1">Phone Number</Label>
          <Input
            type="tel"
            placeholder="Phone Number"
            className="bg-[#1a1827] border-white/10 text-white placeholder:text-white/30 h-10 sm:h-11 md:h-12 focus:border-brand-purple transition-all text-sm sm:text-base"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-white/70 text-xs sm:text-sm font-medium ml-1">Message</Label>
          <Textarea
            placeholder="Tell us about your project..."
            className="bg-[#1a1827] border-white/10 text-white placeholder:text-white/30 min-h-[100px] sm:min-h-[110px] md:min-h-[120px] focus:border-brand-purple transition-all resize-none text-sm sm:text-base"
          />
        </div>

        <div className="flex justify-end pt-4">
          <Button size="lg" className="bg-brand-purple hover:bg-brand-purple-dark text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-6 text-sm sm:text-base md:text-lg font-semibold rounded-lg transition-all hover:scale-105 shadow-xl shadow-brand-purple/20">
            Send Message
          </Button>
        </div>
      </form>
    </div>
  );
};
