"use client";

import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

export default function Education() {
  return (
    <section className="md:pt-24 pt-16 md:px-16 px-4 pb-20 min-h-[60vh]" id="education">
      <SectionHeader
        title="Education"
        subtitle="Academic foundation in software engineering."
        accentWidth="w-[40%]"
      />

      <AnimatedReveal delay={150}>
        <div className="mt-12 relative pl-8 border-l-2 border-emerald-400/30">
          <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-emerald-400 border-4 border-[#0c0c0c] shadow-[0_0_12px_rgba(52,211,153,0.5)]" />

          <div className="glass-card rounded-2xl p-6 sm:p-8 hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-white">
              B.Sc. in Software Engineering
            </h3>
            <p className="text-emerald-400/90 font-medium mt-1">Bahir Dar University</p>
            <p className="text-sm text-gray-400 mt-2">2021–2026</p>
            <p className="text-sm text-gray-500 mt-1">Graduated: 2026</p>
          </div>
        </div>
      </AnimatedReveal>
    </section>
  );
}
