"use client";

import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import AnimatedReveal from "./AnimatedReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [emailJsReady, setEmailJsReady] = useState(false);
  const [emailJsError, setEmailJsError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "se-j2iNa3F5ebJLmg";
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (!serviceId || !templateId) {
      setEmailJsError("EmailJS is not fully configured. Please set service and template IDs.");
      setEmailJsReady(false);
      return;
    }

    emailjs.init(publicKey);
    setEmailJsReady(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!emailJsReady) {
      alert("Email service is not configured. Please contact me directly if you need help.");
      return;
    }

    setIsSubmitting(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      reply_to: formData.email,
    };

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams
      )
      .then(() => {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("Failed to send message. Please try again later.");
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <section className="md:pt-24 pt-16 md:px-16 px-4 pb-24 min-h-[60vh]" id="contact">
      <SectionHeader
        title="Contact"
        subtitle="Let's discuss your next project or opportunity."
        accentWidth="w-[20%]"
      />

      <div className="mt-12 grid lg:grid-cols-5 gap-10">
        <AnimatedReveal className="lg:col-span-2" delay={100}>
          <div className="space-y-4">
            <a
              href="mailto:diresshibritu@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl glass-card hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="p-3 rounded-lg bg-emerald-400/10 text-emerald-400 group-hover:scale-110 transition-transform">
                <MdEmail className="text-xl" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                <p className="text-white text-sm">diresshibritu@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+251966220058"
              className="flex items-center gap-4 p-4 rounded-xl glass-card hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="p-3 rounded-lg bg-emerald-400/10 text-emerald-400 group-hover:scale-110 transition-transform">
                <MdPhone className="text-xl" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                <p className="text-white text-sm">+251966220058</p>
              </div>
            </a>
            <div className="flex gap-3 pt-2">
              <a
                href="https://github.com/Hibritu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-card hover:scale-110 transition-transform text-emerald-400"
                aria-label="GitHub"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href="https://www.linkedin.com/in/hibritu-diress-5b5656307/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-card hover:scale-110 transition-transform text-emerald-400"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>
        </AnimatedReveal>

        <AnimatedReveal className="lg:col-span-3" delay={200}>
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl text-white font-semibold mb-6">Send a Message</h3>
            {emailJsError && (
              <p className="text-amber-400/90 text-sm mb-4">{emailJsError}</p>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-xl bg-black/30 text-white border border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/30 transition-all placeholder:text-gray-500"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-xl bg-black/30 text-white border border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/30 transition-all placeholder:text-gray-500"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 rounded-xl bg-black/30 text-white border border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/30 transition-all resize-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
