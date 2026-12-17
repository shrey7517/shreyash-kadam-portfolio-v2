"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { motion } from "framer-motion";

interface NavItem {
  id: string;
  label: string;
  number: string;
}

const navItems: NavItem[] = [
  { id: "about", label: "ABOUT", number: "01" },
  { id: "skills", label: "SKILLS", number: "02" },
  { id: "projects", label: "PROJECTS", number: "03" },
  { id: "research", label: "RESEARCH", number: "04" },
  { id: "credentials", label: "CREDENTIALS", number: "05" },
  { id: "contact", label: "CONTACT", number: "06" },
];

export default function Navigation() {
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px", // triggers when section dominates viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    lenis?.scrollTo(`#${id}`, { offset: 0, duration: 1.5 });
  };

  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <nav className="fixed left-8 xl:left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-50 select-none">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              data-hover="pointer"
              className="group flex items-center gap-4 text-left focus:outline-none py-2"
            >
              {/* Index Number */}
              <span
                className={`font-mono text-[10px] tracking-widest transition-colors duration-300 ${
                  isActive ? "text-accent-orange font-bold" : "text-text-muted group-hover:text-text-cream"
                }`}
              >
                {item.number}
              </span>

              {/* Expandable Line Divider */}
              <motion.span
                className={`h-[1px] bg-current transition-colors duration-300 ${
                  isActive ? "text-accent-orange" : "text-text-muted/40 group-hover:text-text-cream"
                }`}
                animate={{ width: isActive ? 48 : 16 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />

              {/* Label Text */}
              <span
                className={`font-mono text-[10px] tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? "text-text-cream font-bold" : "text-text-muted group-hover:text-text-cream"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile/Tablet Sticky Top Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-background-dark/85 backdrop-blur-md border-b border-text-cream/5 flex items-center justify-between gap-4 px-4 sm:px-6 z-[40] lg:hidden select-none">
        <button
          onClick={() => lenis?.scrollTo(0, { duration: 1.5 })}
          className="font-display font-extrabold text-sm tracking-wider uppercase text-text-cream shrink-0"
        >
          S. KADAM
        </button>

        <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-mono text-[10px] tracking-widest focus:outline-none transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  isActive ? "text-accent-orange font-bold" : "text-text-muted"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>
    </>
  );
}
