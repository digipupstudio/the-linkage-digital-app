import { useEffect } from "react";

export const Testimonial = () => {
  useEffect(() => {
    // Load Elfsight widget script with a small delay to let DOM settle
    const existingScript = document.querySelector('script[src="https://elfsightcdn.com/platform.js"]');

    if (!existingScript) {
      // Use requestAnimationFrame to wait for DOM to be fully painted
      requestAnimationFrame(() => {
        setTimeout(() => {
          const script = document.createElement("script");
          script.src = "https://elfsightcdn.com/platform.js";
          script.async = true;
          document.body.appendChild(script);
        }, 100);
      });
    }
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 bg-[#110816] relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F4ffb27d4f35e4624a6cecd10aa541cf5%2F257e3ae907194e31a212c2ef33469ce1?format=webp&width=2000"
          alt="Purple Swirl Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#110816]/60 backdrop-blur-[2px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved by Our Clients
          </h2>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            See what our satisfied clients say about working with us
          </p>
        </div>

        {/* Elfsight Google Reviews Widget */}
        <div className="flex justify-center">
          <div className="w-full max-w-4xl">
            <div className="elfsight-app-60a34734-476a-494f-a25a-585ac60401d1" data-elfsight-app-lazy />
          </div>
        </div>
      </div>
    </section>
  );
};
