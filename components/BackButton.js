import Link from "next/link";

export default function BackButton({ label = "Back to Home" }) {
  return (
    <div className="mb-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card text-emerald-400 hover:text-emerald-300 transition-all duration-300 hover:scale-[1.02] group"
        aria-label="Go back to home"
      >
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-x-1"
        >
          ←
        </span>
        {label}
      </Link>
    </div>
  );
}
