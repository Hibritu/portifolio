"use client";

import { useInView } from "../hooks/useInView";

export default function SectionHeader({ title, subtitle, accentWidth = "w-[20%]" }) {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`w-fit transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <p className="text-xs uppercase tracking-[0.35em] text-emerald-400/80 font-medium mb-2">
        Portfolio
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-white pb-3">{title}</h2>
      {subtitle && <p className="text-gray-400 max-w-2xl mb-2">{subtitle}</p>}
      <div className="rounded-full border border-white/10 overflow-hidden bg-white/5">
        <hr className={`border-[3px] border-emerald-400 ${accentWidth} transition-all duration-1000 delay-300 ${
          isInView ? "opacity-100" : "opacity-0"
        }`} />
      </div>
    </div>
  );
}
