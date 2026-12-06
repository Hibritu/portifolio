"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";
import Image from 'next/image';

export default function HeroSection() {
  const roles = [
    "Full‑stack developer",
    "Backend developer",
    "Frontend developer",
    "Mobile app developer",
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2500);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <section id="about" className="w-full relative pt-8 pb-24 px-4 sm:px-8 lg:px-16">
      <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-emerald-400/60 animate-pulse" />
      <div className="absolute top-40 right-16 w-1.5 h-1.5 rounded-full bg-cyan-400/50 animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="flex sm:flex-row flex-col-reverse gap-12 justify-center items-center">
        <div
          className={`sm:text-left text-center text-white max-w-2xl transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-emerald-400 text-xs font-medium uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for hire
          </div>

          <p className="text-gray-400 text-lg mb-2">My name is</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            <span className="text-gradient">Hibritu Diresss</span>
          </h1>

          <div className="h-16 sm:h-20 flex items-center sm:justify-start justify-center">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white" aria-live="polite">
              I am{" "}
              <span
                key={roleIndex}
                className="text-emerald-400 inline-block animate-fade-in-up"
              >
                {roles[roleIndex]}
              </span>
            </h2>
          </div>

          <p className="mt-4 text-lg text-gray-400 leading-relaxed max-w-xl">
            a Full‑stack developer crafting responsive, accessible, and scalable products with
            Next.js, Node.js (Express), Laravel, and Flutter.
          </p>

          <div
            className="mt-8 flex items-center gap-5 sm:justify-start justify-center"
            aria-label="Social links"
          >
            <a
              href="https://github.com/Hibritu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl glass-card hover:scale-110 transition-transform duration-300"
            >
              <FaGithub className="text-2xl text-emerald-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/hibritu-diress-5b5656307/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl glass-card hover:scale-110 transition-transform duration-300"
            >
              <FaLinkedin className="text-2xl text-emerald-400" />
            </a>
          </div>

          <div className="mt-8 flex sm:flex-row flex-col gap-4 sm:justify-start justify-center">
            <a href="/details/contact">
              <button className="btn-primary w-full sm:w-auto">Contact Me</button>
            </a>
            <a href="/Hibritu_Diress_CV.pdf" download="Hibritu_Diress_CV.pdf">
              <button className="btn-outline w-full sm:w-auto border-amber-500/50 text-amber-400 hover:bg-amber-500/10">
                Download CV
              </button>
            </a>
          </div>
        </div>

        <div
          className={`relative md:w-64 sm:w-56 w-48 group transition-all duration-1000 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[3rem] blur-3xl bg-gradient-to-tr from-emerald-400/30 via-emerald-300/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="pointer-events-none absolute -inset-3 rounded-[3rem] border border-emerald-400/20 animate-pulse-glow" />
          <div className="pointer-events-none absolute -inset-1 rounded-[3rem] border border-emerald-400/10 [mask-image:radial-gradient(circle,transparent_60%,black)] animate-[spin_25s_linear_infinite]" />
          <Image
            className="relative z-10 w-full h-auto rounded-[2.5rem] sm:rounded-br-[5rem] sm:rounded-tl-[5rem] border border-emerald-400/30 shadow-2xl shadow-emerald-900/20 transition-transform duration-500 ease-out group-hover:scale-[1.03] animate-float"
            src="/images/hibr.JPG"
            alt="Hibritu Diresss"
            width={400}
            height={400}
            priority
          />
        </div>
      </div>
    </section>
  );
}
