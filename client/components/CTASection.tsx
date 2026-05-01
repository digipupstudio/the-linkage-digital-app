import { Button } from "@/components/ui/button";

export const CTASection = ({ id, onOpenModal }: { id?: string; onOpenModal?: () => void }) => {
  return (
    <section id={id} className="py-12 sm:py-16 md:py-24 px-4 md:px-8 bg-white overflow-hidden relative">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 space-y-3 sm:space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#110816] tracking-tight">
            Ready to Get Your Free Demo Website?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-brand-purple font-semibold">
            See exactly what your website will look like before you decide to buy.
          </p>
          <div className="pt-2 sm:pt-3 md:pt-4">
            <Button
              onClick={onOpenModal}
              size="lg"
              className="bg-brand-purple hover:bg-brand-purple-dark text-white rounded-md px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-6 text-sm sm:text-base md:text-lg font-bold transition-all hover:scale-105 shadow-lg shadow-brand-purple/20 cursor-pointer"
            >
              Get Your Free Demo Now
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -right-16 sm:-right-20 md:-right-32 w-56 sm:w-72 md:w-96 h-56 sm:h-72 md:h-96 bg-brand-purple/5 blur-[80px] sm:blur-[100px] rounded-full -z-0" />
      <div className="absolute bottom-1/4 -left-16 sm:-left-20 md:-left-32 w-56 sm:w-72 md:w-96 h-56 sm:h-72 md:h-96 bg-brand-purple/5 blur-[80px] sm:blur-[100px] rounded-full -z-0" />
    </section>
  );
};
