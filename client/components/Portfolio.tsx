import { motion } from "framer-motion";
import { useState } from "react";
import { Activity, Zap, CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "TrackFlow",
    label: "iOS Fitness Tracking App",
    icon: Activity,
    features: ["Real-time heart rate", "Workout history", "Goal tracking"],
    gradient: "from-blue-400 to-blue-600"
  },
  {
    title: "MindEase",
    label: "Mental Health & Wellness App",
    icon: Zap,
    features: ["Meditation guides", "Mood tracking", "Expert support"],
    gradient: "from-purple-400 to-purple-600"
  },
  {
    title: "OrderHub",
    label: "Restaurant Management App",
    icon: CheckCircle2,
    features: ["Real-time orders", "Menu management", "Customer analytics"],
    gradient: "from-orange-400 to-orange-600"
  }
];

export const Portfolio = ({ id }: { id?: string }) => {
  return (
    <section id={id} className="py-12 sm:py-16 md:py-24 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#110816] text-center mb-8 sm:mb-12 md:mb-16 tracking-tight">
          Apps That Scale. Companies That Grow.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center"
              >
                {/* iPhone Mockup Frame */}
                <div className="w-full max-w-xs mx-auto relative mb-6">
                  {/* iPhone Bezel */}
                  <div className="bg-gray-900 rounded-[40px] p-3 shadow-2xl border-8 border-gray-800">
                    {/* Screen */}
                    <div className={`bg-gradient-to-br ${project.gradient} rounded-[32px] aspect-[9/19.5] flex flex-col items-center justify-center relative overflow-hidden p-6`}>
                      {/* Status bar simulation */}
                      <div className="absolute top-6 left-0 right-0 flex justify-between px-8 text-white text-xs font-semibold">
                        <span>9:41</span>
                        <span>●●●●●</span>
                      </div>

                      {/* App Icon/Content */}
                      <div className="flex flex-col items-center justify-center h-full gap-4 text-white">
                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-2">
                          <IconComponent size={48} className="text-white" />
                        </div>
                        <h3 className="text-2xl font-black text-white text-center leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-white/80 text-xs text-center mt-2">
                          {project.label}
                        </p>
                      </div>

                      {/* Notch */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl" />
                    </div>
                  </div>

                  {/* Home Indicator */}
                  <div className="flex justify-center mt-3">
                    <div className="w-32 h-1 bg-gray-900 rounded-full" />
                  </div>
                </div>

                {/* App Details */}
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-purple mb-3 text-center">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-500 font-medium text-center mb-4">
                  {project.label}
                </p>

                {/* Features List */}
                <div className="w-full space-y-2">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
