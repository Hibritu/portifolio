"use client";

import { SiLaravel, SiNodedotjs, SiExpress, SiFlutter, SiNextdotjs } from "react-icons/si";
import { useState, useEffect } from "react";
import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

export default function Skills() {
  const radius = 130;
  const size = 340;
  const skills = [
    { name: "Laravel", Icon: SiLaravel },
    { name: "Node.js", Icon: SiNodedotjs },
    { name: "Express", Icon: SiExpress },
    { name: "Flutter", Icon: SiFlutter },
    { name: "Next.js", Icon: SiNextdotjs },
  ];

  const colorClass = {
    Laravel: "text-[#FF2D20]",
    "Node.js": "text-[#5FA04E]",
    Express: "text-white",
    Flutter: "text-[#54C5F8]",
    "Next.js": "text-white",
  };

  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    setStartAnimation(true);
  }, []);

  return (
    <section className="w-full py-20 px-4 sm:px-16 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <SectionHeader
          title="Skills"
          subtitle="Technologies I use to build reliable, scalable applications."
          accentWidth="w-[30%]"
        />
      </div>

      <AnimatedReveal className="mt-14">
        <div
          className="relative flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          <div
            className={`absolute inset-0 rounded-full border border-emerald-500/20 ${
              startAnimation ? "animate-spin-slow" : ""
            }`}
            aria-hidden
          />
          <div
            className="absolute inset-4 rounded-full border border-dashed border-emerald-400/10"
            aria-hidden
          />
          <div className="absolute inset-0 rounded-full bg-emerald-400/5 blur-2xl" aria-hidden />

          {skills.map((s, idx) => {
            const angle = (360 / skills.length) * idx;
            const transform = `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`;
            return (
              <div
                key={s.name}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ transform }}
              >
                <div className="flex flex-col items-center gap-2 p-3 rounded-2xl glass-card hover:scale-110 transition-transform duration-300">
                  <s.Icon
                    className={`drop-shadow-[0_0_12px_rgba(16,185,129,0.4)] ${colorClass[s.name]}`}
                    size={36}
                    aria-label={s.name}
                    title={s.name}
                    suppressHydrationWarning
                  />
                  <span className="text-xs text-gray-300 font-medium">{s.name}</span>
                </div>
              </div>
            );
          })}

          <div className="w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.6)] animate-pulse" />
        </div>
      </AnimatedReveal>
    </section>
  );
}
