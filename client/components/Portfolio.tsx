import { motion } from "framer-motion";
import { useState } from "react";
import { ProjectModal } from "./ProjectModal";

const projects = [
  {
    title: "Mobile Audio Solutions",
    image: "https://cdn.builder.io/api/v1/image/assets%2F047d1840961a481cb83b4782a1b2b517%2F844fd107fd18488e9833d70d04af0260?format=webp&width=800&height=1200",
    label: "Professional Audio Installation",
    url: "https://mobile-audio-solutions.vercel.app/"
  },
  {
    title: "Mindstrive Wellness",
    image: "https://cdn.builder.io/api/v1/image/assets%2F047d1840961a481cb83b4782a1b2b517%2F796182aa49dc4f7b898b8a4dec04e521?format=webp&width=800&height=1200",
    label: "Mental Health Wellness Clinic",
    url: "https://mindstrivewellness.com/"
  },
  {
    title: "Nedzpur Production",
    image: "https://cdn.builder.io/api/v1/image/assets%2F047d1840961a481cb83b4782a1b2b517%2F1f2c70a5366147aeb3f3edd141a4aa6f?format=webp&width=800&height=1200",
    label: "Full-Stack IT Services",
    url: "https://www.nedzpurproduction.com/"
  }
];

export const Portfolio = ({ id }: { id?: string }) => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section id={id} className="py-12 sm:py-16 md:py-24 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#110816] text-center mb-8 sm:mb-12 md:mb-16 tracking-tight">
          Real Projects. Real Businesses.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-gray-100 mb-4 sm:mb-6 md:mb-8 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-brand-purple font-bold px-6 py-2 rounded-full shadow-lg">View Project</span>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-purple mb-2">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-500 font-medium">{project.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <ProjectModal
      isOpen={!!selectedProject}
      project={selectedProject}
      onClose={() => setSelectedProject(null)}
    />
    </>
  );
};
