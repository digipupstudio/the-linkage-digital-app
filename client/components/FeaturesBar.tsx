import { Smartphone, Code, Rocket, BarChart3, Shield } from "lucide-react";

const features = [
  { icon: Smartphone, label: "iOS & Android" },
  { icon: Code, label: "Native & Cross-Platform" },
  { icon: Rocket, label: "App Store Ready" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Shield, label: "Secure & Scalable" },
];

export const FeaturesBar = ({ onOpenModal }: { onOpenModal?: () => void }) => {
  return (
    <section className="bg-[#110816] py-8 sm:py-12 md:py-16 px-4 relative overflow-hidden">
      {/* Wave/Gradient Background overlay */}
      <div className="absolute inset-0 opacity-100 pointer-events-none">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F4ffb27d4f35e4624a6cecd10aa541cf5%2Fd086e29586074d50828c9b08601df94e?format=webp&width=2000"
          alt="Purple Swirl Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto relative z-10">
        <h2 className="text-center text-white text-base sm:text-lg md:text-2xl font-bold mb-6 sm:mb-8 md:mb-12 uppercase tracking-[0.2em] opacity-90 drop-shadow-sm">
          Everything You Need To Launch Your App
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 md:gap-8 items-center justify-items-center">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={onOpenModal}
              className="flex flex-col items-center gap-4 group cursor-pointer transition-all hover:-translate-y-2 bg-transparent border-none p-0"
            >
              <div className="p-2 sm:p-3 md:p-4 bg-white/10 rounded-xl group-hover:bg-brand-purple/30 transition-all shadow-xl backdrop-blur-sm border border-white/5">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white group-hover:text-brand-purple-light transition-colors" />
              </div>
              <span className="text-white text-xs sm:text-sm md:text-base font-bold tracking-wider opacity-80 group-hover:opacity-100 uppercase transition-opacity text-center">
                {feature.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
