import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Hero = ({ onOpenModal }: { onOpenModal: () => void }) => {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-24 px-4 md:px-8">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F4ffb27d4f35e4624a6cecd10aa541cf5%2Faae30572295f47fb8fd60a642b90b966?format=webp&width=2000"
          alt="Purple background with streak"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#110816]/30 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-24 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 sm:mb-8 md:mb-12 uppercase tracking-tighter">
            <div className="block text-white">TURN YOUR IDEA</div>
            <div className="flex items-baseline gap-x-3 flex-wrap">
              <span className="text-black">INTO A MOBILE</span>
              <span className="text-white">APP</span>
            </div>
            <div className="block text-black">THAT SCALES</div>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-black/70 mb-6 sm:mb-8 md:mb-10 max-w-lg font-medium tracking-tight">
            We build iOS and Android apps that users love. From concept to launch, we handle everything with proven expertise.
          </p>
          <Button
            onClick={onOpenModal}
            size="lg"
            className="bg-gradient-to-r from-[#6b21a8] to-[#4c1d95] hover:from-[#7c3aed] hover:to-[#5b21b6] text-white rounded-[12px] px-6 py-3 sm:px-8 sm:py-4 md:px-12 md:py-8 text-sm sm:text-base md:text-xl font-bold transition-all hover:scale-105 shadow-[0_10px_30px_rgba(107,33,168,0.4)] border-none cursor-pointer"
          >
            View Our Plans
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 w-full group">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F047d1840961a481cb83b4782a1b2b517%2F2898a38d96494b25a77d85bf7ad2d193?format=webp&width=800&height=1200"
              alt="Website Mockup"
              className="w-full h-auto relative z-10 drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
            />
            {/* Pronounced Shadow Gradient below the image */}
            <div className="absolute -bottom-6 sm:-bottom-8 md:-bottom-10 left-1/2 -translate-x-1/2 w-[80%] sm:w-[85%] h-16 sm:h-20 md:h-24 bg-black/50 blur-[40px] sm:blur-[50px] rounded-[100%] z-0 group-hover:bg-black/70 transition-colors duration-500" />
          </div>

          {/* Subtle Glow beneath the mockup */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full sm:w-[120%] md:w-[130%] h-full sm:h-[120%] md:h-[130%] bg-purple-500/20 blur-[120px] sm:blur-[150px] md:blur-[180px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};
