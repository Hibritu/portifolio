"use client";

import dynamic from 'next/dynamic';
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";

const WhatIDo = dynamic(() => import("../components/WhatIDo"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });
const Education = dynamic(() => import("../components/Education"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });
const Experience = dynamic(() => import("../components/Experience"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });
const Certificates = dynamic(() => import("../components/Certificates"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });
const Contact = dynamic(() => import("../components/Contact"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });
const Skills = dynamic(() => import("../components/Skills"), { loading: () => <div className="h-20 animate-pulse bg-white/5" /> });

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080808]">
      <div className="pointer-events-none fixed inset-0 bg-mesh" />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none fixed top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full" />
      <div className="pointer-events-none fixed bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/8 blur-[100px] rounded-full" />

      <div className="relative z-10 xl:w-[99%] lg:w-[100%] md:w-[92%] mx-auto md:px-0 px-3 md:my-8 my-4">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl shadow-black/50 bg-[#0c0c0c]/90 backdrop-blur-sm">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

          <Navbar />

          <div className="w-full flex flex-col items-center">
            <HeroSection />

            <main className="w-full">
              <WhatIDo />
              <div className="section-divider mx-8 sm:mx-16" />
              <Skills />
              <div className="section-divider mx-8 sm:mx-16" />
              <Education />
              <div className="section-divider mx-8 sm:mx-16" />
              <Experience />
              <div className="section-divider mx-8 sm:mx-16" />
              <Certificates />
              <div className="section-divider mx-8 sm:mx-16" />
              <Contact />
            </main>

            <footer className="w-full mt-4 border-t border-white/[0.06] py-10 bg-[#0a0a0a]/80">
              <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-gray-500 text-sm">
                  2025 Hibritu Diresss. All rights reserved.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-6">
                  <a
                    href="https://github.com/Hibritu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 text-sm font-medium"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/hibritu-diress-5b5656307/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 text-sm font-medium"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="tel:+251966220058"
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 text-sm"
                    aria-label="Phone"
                    title="Call me"
                  >
                    tel:+251966220058
                  </a>
                  <a
                    href="mailto:diresshibritu@gmail.com"
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 text-sm"
                    aria-label="Email"
                    title="Email me"
                  >
                    diresshibritu@gmail.com
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
