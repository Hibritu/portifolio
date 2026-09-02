"use client";

import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

const certificates = [
  {
    title: "Front end developer libraries",
    image: "/images/fcc.jpg",
    alt: "Flutter App Development Certificate",
  },
  {
    title: "mobile app development",
    image: "/images/cer.png",
    alt: "Cybersecurity Fundamentals Certificate",
  },
  {
    title: "Software Testing",
    image: "/images/reco.png",
    alt: "software testing Certificate",
  },
  {
    title: "Temporary Certificate of Graduation",
    image: "/images/tempo.png",
    alt: "Temporary Certificate",
  },
];

export default function Certificates() {
  return (
    <section className="md:pt-24 pt-16 md:px-16 px-4 pb-20 min-h-[60vh]" id="certificates">
      <SectionHeader
        title="Certificates"
        subtitle="Credentials that validate my technical expertise."
        accentWidth="w-[25%]"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {certificates.map((cert, index) => (
          <AnimatedReveal key={cert.title} delay={index * 100}>
            <div className="group text-center">
              <div className="glass-card rounded-2xl p-5 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-emerald-400 transition-colors capitalize">
                  {cert.title}
                </h3>
                <div className="relative overflow-hidden rounded-xl border border-white/[0.06]">
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    className="w-full rounded-xl shadow-lg mx-auto transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
