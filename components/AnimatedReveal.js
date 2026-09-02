"use client";

import { useInView } from "../hooks/useInView";

export default function AnimatedReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const [ref, isInView] = useInView();

  const directionClass = {
    up: "translate-y-8",
    down: "-translate-y-8",
    left: "translate-x-8",
    right: "-translate-x-8",
    none: "",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${directionClass[direction]}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
