import { Lightbulb, Pencil, Code2, Rocket } from "lucide-react";

const steps = [
  { icon: Lightbulb, label: "Discover" },
  { icon: Pencil, label: "Design" },
  { icon: Code2, label: "Develop" },
  { icon: Rocket, label: "Launch" },
];

export const Process = ({ id }: { id?: string }) => {
  return (
    <section id={id} className="py-12 sm:py-16 md:py-24 px-4 bg-gradient-to-br from-[#f8f6ff] via-[#eeebff] to-[#f8f6ff] relative overflow-hidden">
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#110816] text-center mb-8 sm:mb-12 md:mb-16 tracking-tight">
          Our Proven Process
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 items-center justify-items-center relative">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-brand-purple/5 hidden md:block -translate-y-1/2 -z-0" />
          
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex flex-col items-center gap-6 relative z-10 group cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white shadow-xl shadow-brand-purple/10 flex items-center justify-center border-4 border-transparent group-hover:border-brand-purple/20 transition-all duration-300">
                <step.icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-brand-purple group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-base sm:text-lg md:text-2xl font-bold text-[#110816] tracking-tight group-hover:text-brand-purple transition-colors">
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Glow Effects */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-full h-40 bg-brand-purple/5 blur-[80px] -z-10" />
    </section>
  );
};
