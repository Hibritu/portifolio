"use client";

import { FaBriefcase } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

const experiences = [
  {
    company: "Wiizgood Trading PLC",
    title: "Hybrid Full Stack Developer",
    period: "September 2026 – Present",
    description: (
      <>
        Working on <span className="font-medium text-white">ERP system customization</span>,
        developing and maintaining business workflows, and improving existing
        applications using{" "}
        <span className="font-medium text-white">Flutter</span>,{" "}
        <span className="font-medium text-white">Laravel</span>, and backend
        technologies. Contributing to the customization and maintenance of
        three Flutter mobile applications and two Laravel Blade-based admin
        applications to support trading operations.
      </>
    ),
  },
];
  {
    company: "Ewneet Comnication p.l.c",
    period: "February 2025 – july 2025",
    description: (
      <>
        Built responsive mobile and web apps using{" "}
        <span className="font-medium text-white">next.js</span> and{" "}
        <span className="font-medium text-white">Laravel</span>. Gained hands-on experience in
        full-stack development and agile workflows.
      </>
    ),
  },
  {
    company: "INSA",
    period: "February 2025 – june 2025",
    description: (
      <>
        Built responsive mobile and web apps using{" "}
        <span className="font-medium text-white">Flutter</span> and{" "}
        <span className="font-medium text-white">express</span>. Gained hands-on experience in
        full-stack development and agile workflows.
      </>
    ),
  },
  {
    company: "INSA (Information Network Security Administration)",
    title: "Cyber Talent Training",
    period: "August 2025",
    description: (
      <>
        Successfully progressed to the{" "}
        <span className="font-medium text-white">4th round</span> of the INSA Cyber Talent
        Training Program. Strengthened my skills in cybersecurity fundamentals, secure software
        development, networking, Linux, problem-solving, teamwork, and practical programming through
        hands-on training and technical assessments.
      </>
    ),
  },
];

export default function Experience() {
  return (
    <section className="md:pt-24 pt-16 md:px-16 px-4 pb-20 min-h-[60vh]" id="experience">
      <SectionHeader
        title="Experience"
        subtitle="Professional roles and hands-on training."
        accentWidth="w-[25%]"
      />

      <div className="mt-12 space-y-6">
        {experiences.map((exp, index) => (
          <AnimatedReveal key={exp.company + exp.period} delay={index * 100}>
            <div className="group flex gap-5 p-6 rounded-2xl glass-card hover:-translate-y-1 transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-xl bg-emerald-400/10 border border-emerald-400/20 group-hover:scale-110 transition-transform duration-300">
                  <FaBriefcase className="text-2xl text-emerald-400" />
                </div>
              </div>
              <div className="text-white min-w-0">
                <h3 className="text-lg sm:text-xl font-semibold">
                  {exp.title ? (
                    <>
                      {exp.title} – <span className="text-gray-300">{exp.company}</span>
                    </>
                  ) : (
                    <>
                      Experience – <span className="text-gray-300">{exp.company}</span>
                    </>
                  )}
                </h3>
                <p className="text-sm text-emerald-400/80 mt-1 mb-3">{exp.period}</p>
                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
