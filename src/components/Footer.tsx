"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import MagneticButton from "./MagneticButton";

// GITHUB CONFIGURATION PATH
const GITHUB_URL = "https://github.com/shrey7517/";

// LINKEDIN CONFIGURATION PATH
const LINKEDIN_URL = "https://www.linkedin.com/in/shreyash-kadam-324811313/";

// PRIMARY EMAIL CONFIGURATION PATH
const EMAIL_ADDRESS = "shreyash.kadam23@pccoepune.org";

// PHONE CONFIGURATION PATH
const PHONE_NUMBER = "+917517028731";
const PHONE_DISPLAY = "+91 75170 28731";

// INSTAGRAM CONFIGURATION PATH
const INSTAGRAM_URL = "https://www.instagram.com/the_maratha7/";

// ALTERNATE PORTFOLIO VERSION URL
const ALT_PORTFOLIO_URL = "https://sk-portfolio-firebase-d1e7f.web.app/contact.html";

export default function Footer() {
  const lenis = useLenis();

  const handleScrollTop = () => {
    lenis?.scrollTo(0, { duration: 2 });
  };

  return (
    <footer
      id="contact"
      className="relative bg-background-dark py-24 px-6 md:px-16 lg:pl-48 w-full border-t border-text-cream/5 select-none overflow-hidden"
    >
      {/* Background Decorative Mesh Glow */}
      <div className="absolute -bottom-48 left-1/2 transform -translate-x-1/2 w-[600px] h-[300px] bg-accent-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        {/* Massive Screen-Width Typography CTA */}
        <div className="w-full text-center py-8">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            data-hover="pointer"
            className="text-[12vw] font-black tracking-tighter leading-none font-display uppercase text-text-cream hover:text-outline transition-colors duration-700 select-none"
          >
            {"LET'S BUILD."}
          </motion.h2>
        </div>

        {/* Magnetic Social Links Section */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-10 mt-12 mb-16">
          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-mono tracking-widest text-text-muted hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [GITHUB]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-mono tracking-widest text-text-muted hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [LINKEDIN]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="text-sm sm:text-base font-mono tracking-widest text-text-muted hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [EMAIL]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="text-sm sm:text-base font-mono tracking-widest text-text-muted hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [{PHONE_DISPLAY}]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-mono tracking-widest text-text-muted hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [INSTAGRAM]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href="/resume/Shreyash_Kadam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-mono tracking-widest text-accent-gold hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [RESUME PDF]
            </a>
          </MagneticButton>

          <MagneticButton range={60} strength={0.4} data-hover="magnetic">
            <a
              href={ALT_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-mono tracking-widest text-accent-gold hover:text-accent-orange transition-colors duration-300 px-4 py-2"
            >
              [ALT PORTFOLIO VERSION]
            </a>
          </MagneticButton>
        </div>

        {/* Direct Contact Line */}
        <p className="text-xs font-mono text-text-muted/80 mb-12 text-center break-all">
          {EMAIL_ADDRESS}
        </p>

        {/* Sub-Footer: Copyright, Location, Back to Top */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 border-t border-text-cream/5 pt-12 text-xs font-mono text-text-muted">
          {/* Copyright */}
          <div>
            <p suppressHydrationWarning>© {new Date().getFullYear()} SHREYASH KADAM. ALL RIGHTS RESERVED.</p>
          </div>

          {/* Location & Timezone Indicator */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-orange animate-ping" />
            <p>PUNE, MAHARASHTRA, INDIA / GMT+5:30</p>
          </div>

          {/* Magnetic Back To Top Button */}
          <div>
            <MagneticButton range={50} strength={0.3}>
              <button
                onClick={handleScrollTop}
                data-hover="pointer"
                className="flex items-center gap-2 hover:text-text-cream transition-colors duration-300 focus:outline-none py-2"
              >
                BACK TO TOP
                <ArrowUp className="w-3 h-3 text-accent-gold" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
