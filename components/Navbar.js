"use client";

import { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "#about", label: "About", isAnchor: true },
  { href: "/details/whatIDo", label: "Work" },
  { href: "/details/education", label: "Education" },
  { href: "/details/skills", label: "Skills" },
  { href: "/details/experience", label: "Experience" },
  { href: "/details/certificates", label: "Certificates" },
  { href: "/details/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`sticky top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0c0c0c]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent rounded-2xl ">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a
                href="#"
                className="group flex items-center gap-1 text-sm font-bold tracking-widest"
              >
                {["P", "O", "R", "T", "F", "O", "L", "I", "O"].map((letter, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 transition-all duration-300 group-hover:bg-emerald-400/20 group-hover:scale-110"
                    style={{ transitionDelay: `${idx * 30}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-3/4 rounded-full" />
                </a>
              ))}
            </div>

            <div className="hidden lg:block">
              <a href="/details/contact" className="btn-primary text-sm !px-5 !py-2">
                Hire Me
              </a>
            </div>

            <div className="lg:hidden flex items-center">
              <button
                aria-label="Open mobile menu"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg text-emerald-400 hover:bg-emerald-400/10 transition-colors focus:outline-none"
              >
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && <MobileMenu onClose={() => setMobileMenuOpen(false)} />}
    </>
  );
}
