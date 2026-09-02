"use client";

export default function MobileMenu({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-[60] animate-fade-in-up"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div className="fixed inset-y-0 right-0 w-72 max-w-[85vw] bg-[#0c0c0c]/95 backdrop-blur-xl border-l border-white/[0.08] p-6 shadow-2xl animate-slide-in-left">
        <button
          aria-label="Close mobile menu"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-emerald-400 hover:bg-emerald-400/10 transition-colors focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/70 mt-2 mb-8">Menu</p>

        <nav className="space-y-1">
          <a
            href="#about"
            onClick={onClose}
            className="block px-4 py-3 rounded-lg text-emerald-400 bg-emerald-400/10 font-medium transition-colors"
          >
            About
          </a>
          <a
            href="#what-i-do"
            onClick={onClose}
            className="block px-4 py-3 rounded-lg text-gray-300 hover:text-emerald-400 hover:bg-white/[0.04] transition-all"
          >
            What I Do
          </a>
          <a
            href="#clients"
            onClick={onClose}
            className="block px-4 py-3 rounded-lg text-gray-300 hover:text-emerald-400 hover:bg-white/[0.04] transition-all"
          >
            Clients
          </a>
          <a
            href="#fun-facts"
            onClick={onClose}
            className="block px-4 py-3 rounded-lg text-gray-300 hover:text-emerald-400 hover:bg-white/[0.04] transition-all"
          >
            Fun Facts
          </a>
        </nav>

        <div className="absolute bottom-8 left-6 right-6">
          <a href="/details/contact" onClick={onClose} className="btn-primary w-full text-center block text-sm">
            Hire Me
          </a>
        </div>
      </div>
    </div>
  );
}
