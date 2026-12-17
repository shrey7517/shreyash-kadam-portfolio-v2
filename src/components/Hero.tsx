"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const lenis = useLenis();

  const handleScrollDown = () => {
    lenis?.scrollTo("#about", { offset: 0, duration: 1.5 });
  };

  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  // Text mask reveal variant
  const textVariants = {
    hidden: { y: "115%" },
    visible: {
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const tickerItems = ["ADAS", "EMBEDDED SYSTEMS", "COMPUTER VISION", "APPLIED AI"];
  const doubledTicker = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 md:pt-32 pb-10 px-6 md:px-16 lg:pl-48 overflow-hidden bg-background-dark select-none">
      {/* Dark Ambient Grid Glow background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(#1c1c1c 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 70%, transparent 100%)",
          maskImage: "radial-gradient(ellipse at center, black 70%, transparent 100%)",
        }}
      />

      {/* Main typographic header container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col items-start z-10 mt-8 md:mt-16 max-w-7xl mx-auto"
      >
        <div className="overflow-hidden mb-4">
          <motion.p
            variants={textVariants}
            className="text-xs md:text-sm font-mono tracking-[0.25em] text-accent-gold uppercase"
          >
            {"// ADAS • EMBEDDED • COMPUTER VISION • APPLIED AI"}
          </motion.p>
        </div>

        {/* H1: Shreyash Kadam */}
        <div className="overflow-hidden py-1 w-full">
          <motion.h1
            variants={textVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5vw] font-extrabold tracking-tighter leading-[0.95] font-display uppercase text-text-cream"
          >
            SHREYASH KADAM
          </motion.h1>
        </div>

        {/* Subheading */}
        <div className="overflow-hidden py-2 max-w-3xl">
          <motion.p
            variants={textVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-light text-text-muted leading-relaxed"
          >
            Final-Year Electronics &amp; Telecommunication Engineering Student (B.Tech, 2027) — Graduate Engineer Trainee / Associate Engineer Candidate
          </motion.p>
        </div>

        {/* Resume & Alternate Portfolio CTAs */}
        <div className="overflow-hidden pt-4">
          <motion.div
            variants={textVariants}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="/resume/Shreyash_Kadam_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-hover="pointer"
              className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full border border-text-cream/20 text-text-cream hover:border-accent-orange hover:text-accent-orange transition-colors duration-300"
            >
              <span>[ VIEW / DOWNLOAD RESUME ]</span>
            </a>

            <a
              href="https://sk-portfolio-firebase-d1e7f.web.app/contact.html"
              target="_blank"
              rel="noopener noreferrer"
              data-hover="pointer"
              className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full border border-accent-gold/25 text-accent-gold hover:border-accent-orange hover:text-accent-orange transition-colors duration-300"
            >
              <span>[ ANOTHER VERSION OF PORTFOLIO ↗ ]</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Domain Ticker Section */}
      <div className="w-full flex flex-col items-center z-10">
        <div className="w-full overflow-hidden border-y border-text-cream/5 py-4 md:py-6 bg-background-dark/50 backdrop-blur-sm">
          <div className="flex animate-marquee whitespace-nowrap">
            {doubledTicker.map((item, idx) => (
              <div key={idx} className="flex items-center mx-6 md:mx-12">
                <span className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase font-display text-text-cream">
                  {item}
                </span>
                <span className="text-xl sm:text-3xl md:text-4xl text-accent-orange mx-6 md:mx-12 select-none">
                  •
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Area with Scroll Down Indicator */}
      <div className="w-full flex justify-center z-10">
        <button
          onClick={handleScrollDown}
          data-hover="pointer"
          className="group flex flex-col items-center gap-2 text-text-muted hover:text-text-cream transition-colors duration-300 focus:outline-none"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase">SCROLL DOWN</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-4 h-4 text-accent-gold group-hover:text-accent-orange transition-colors duration-300" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
