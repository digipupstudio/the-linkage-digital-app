import { Palette, Pencil, Film, Smartphone, Sparkles } from "lucide-react";

const services = [
  {
    icon: Pencil,
    title: "Web Design",
    description: "Beautiful and responsive websites tailored to your brand",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Creative visual designs for your brand identity",
  },
  {
    icon: Film,
    title: "Video Editing",
    description: "Professional video editing and production services",
  },
  {
    icon: Smartphone,
    title: "App Design",
    description: "User-friendly mobile and web app design",
  },
  {
    icon: Sparkles,
    title: "Animation",
    description: "Engaging animations and motion graphics",
  },
];

export const Services = ({ id, onOpenModal }: { id?: string; onOpenModal?: () => void }) => {
  return (
    <section id={id} className="py-16 md:py-24 px-4 bg-white">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide a comprehensive range of digital services to help your business succeed online
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={onOpenModal}
              className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-200 hover:border-brand-purple hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-full text-left bg-transparent"
            >
              {/* Background accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-brand-purple/10 to-brand-purple/5 rounded-xl group-hover:bg-brand-purple/20 transition-all">
                  <service.icon className="w-8 h-8 text-brand-purple group-hover:text-brand-purple-dark transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-lg font-bold text-gray-900 mb-3 group-hover:text-brand-purple transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-6 h-1 w-0 bg-gradient-to-r from-brand-purple to-brand-purple-light group-hover:w-full transition-all duration-300" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
