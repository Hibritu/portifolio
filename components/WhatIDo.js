import {
  FiCode,
  FiLayout,
  FiArchive,
  FiSmartphone,
  FiBriefcase,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";
import Image from 'next/image';
import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

function ProjectCard({ project, delay = 0 }) {
  return (
    <AnimatedReveal delay={delay}>
      <article className="group h-full flex flex-col rounded-2xl glass-card overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400/20">
        <div className="p-6 pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-400/70 font-medium mb-2">
                {project.category}
              </p>
              <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                {project.title}
              </h3>
              {project.description && (
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{project.description}</p>
              )}
            </div>
            {project.icon && (
              <span className="flex-shrink-0 text-2xl text-emerald-400 p-2.5 rounded-xl bg-emerald-400/10 border border-emerald-400/20">
                <project.icon />
              </span>
            )}
          </div>
        </div>

        {project.media?.type === "gallery" && (
          <div
            className="px-4 pb-4 overflow-x-auto no-scrollbar scroll-smooth"
            aria-label={`${project.title} screenshots`}
          >
            <div className="flex snap-x snap-mandatory gap-3">
              {project.media.items.map((src, i) => (
                <div
                  key={i}
                  className="snap-center snap-always shrink-0 w-64 h-56 flex items-center justify-center bg-black/30 rounded-xl border border-white/[0.06] p-3 hover:border-emerald-400/20 transition-colors"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screen ${i + 1}`}
                    width={256}
                    height={224}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {project.media?.type === "video" && (
          <div className="px-4 pb-4">
            <div className="rounded-xl overflow-hidden border border-white/[0.06] bg-black/40">
              <video
                className="w-full max-h-90 object-contain bg-black"
                controls
                playsInline
                preload="auto"
                aria-label={`${project.title} demo video`}
              >
                <source src={project.media.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}

        {project.links?.length > 0 && (
          <div className="mt-auto px-6 pb-6 pt-2 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-emerald-400/30 text-emerald-400 bg-emerald-400/5 hover:bg-emerald-400/15 transition-all duration-300"
              >
                {link.label === "GitHub" ? <FiGithub className="text-base" /> : <FiExternalLink className="text-base" />}
                {link.label}
              </a>
            ))}
          </div>
        )}
      </article>
    </AnimatedReveal>
  );
}

function ServiceCard({ service, delay = 0 }) {
  return (
    <AnimatedReveal delay={delay}>
      <div className="group flex gap-4 p-5 rounded-2xl glass-card h-full transition-all duration-500 hover:-translate-y-1">
        <span className="flex-shrink-0 text-3xl text-emerald-400 p-3 rounded-xl bg-emerald-400/10 border border-emerald-400/20 group-hover:scale-110 transition-transform duration-300 h-fit">
          <service.icon />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
            {service.title}
          </h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">{service.description}</p>
        </div>
      </div>
    </AnimatedReveal>
  );
}

export default function WhatIDo() {
  const restaurantScreenshots = [
    "/images/re1.png",
    "/images/re2.png",
    "/images/re3.png",
    "/images/re4.png",
    "/images/re5.png",
  ];

  const webProjects = [
    {
      title: "Restaurant Management System",
      category: "Web Development",
      icon: FiCode,
      description: "Full-featured restaurant management with order tracking and admin dashboard.",
      media: { type: "gallery", items: restaurantScreenshots },
      links: [
        {
          href: "https://github.com/Hibritu/Restaurant-managment-system",
          label: "GitHub",
          external: true,
        },
      ],
    },
    {
      title: "Rental Housing Management System ",
      category: "Website Development ",
      icon: FiCode,
      links: [
        { href: "https://github.com/Hibritu/Rental-housing-system", label: "GitHub", external: true },
      ],
    },
    {
      title: "Ewnet communication Internship apply system",
      category: "Website Development",
      icon: FiCode,
      links: [
        {
          href: "https://github.com/ewenet-communication/Intern-reg-sys",
          label: "GitHub",
          external: true,
        },
      ],
    },
    {
      title: "Job platform system",
     
      category: "Website Development",
      icon: FiCode,
      links: [
        {
          href: " https://github.com/lidu-sis/HireHub-Ethiopia",
          label: "GitHub",
          external: true,
        },
      ],
      media: { type: "video", src: "/videos/hirhub.mp4" },
    },
    {
      title: "Create and verify certificate system",
      category: "Website Development",
      icon: FiCode,
      media: { type: "video", src: "/videos/cert.mp4" },
      links: [
        {
          href: "https://my-frontend-dfv15dp5n-hibritus-projects.vercel.app",
          label: "Live Demo",
          external: true,
        },
      ],
    },
  ];

  const mobileProjects = [
    {
      title: "Rental asset system app",
      category: "Mobile",
      icon: FiLayout,
       media: { type: "video", src: "/videos/rentalassetapp.mp4" },
      links: [
        {
          href: "https://github.com/Hibritu/rental-_asset_withimage-_managment_system",
          label: "GitHub",
          external: true,
        },
      ],
    },
    {
      title: "News app",
      category: "Mobile",
      icon: FiLayout,
      links: [
        { href: "https://github.com/Hibritu/New-app-with-flutter", label: "GitHub", external: true },
      ],
    },
  ];

  const services = [
    {
      icon: FiArchive,
      title: "API Integration",
      description:
        "Robust REST integrations, auth, caching, and error handling for reliable, high-performance apps.",
    },
    {
      icon: FiArchive,
      title: "Payment Integration",
      description: "Payment integration with Chapa",
    },
    {
      icon: FiSmartphone,
      title: "Mobile Apps",
      description:
        "Cross-platform Flutter apps with native performance and clean architecture.",
    },
    {
      icon: FiBriefcase,
      title: "Backend & DevOps",
      description:
        "Node.js & Laravel APIs, databases (Postgres, MongoDB, MySQL), logging, and monitoring.",
    },
    {
      icon: FiLayout,
      title: "UI/UX Engineering",
      description:
        "Designing accessible, scalable components and delightful experiences with Tailwind, Headless UI, and motion.",
    },
  ];

  return (
    <section className="md:pt-24 pt-16 md:px-16 px-4 pb-16" id="what-i-do">
      <SectionHeader title="Work" subtitle="Projects and services I deliver for clients and teams." />

      <div className="mt-14">
        <h3 className="text-sm uppercase tracking-[0.3em] text-gray-500 font-medium mb-6">
          Web Projects
        </h3>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">
          {webProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} delay={index * 80} />
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-sm uppercase tracking-[0.3em] text-gray-500 font-medium mb-6">
          Mobile Projects
        </h3>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">
          {mobileProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} delay={index * 80} />
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-sm uppercase tracking-[0.3em] text-gray-500 font-medium mb-6">
          Capabilities
        </h3>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} delay={index * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
