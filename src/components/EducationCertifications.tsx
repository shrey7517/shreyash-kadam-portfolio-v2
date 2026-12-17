"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface AccordionItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  date: string;
  details: string[];
}

const items: AccordionItem[] = [
  {
    id: "edu-btech",
    category: "EDUCATION",
    title: "Bachelor of Technology (B.Tech) — Electronics & Telecommunication",
    subtitle:
      "Pimpri Chinchwad College of Engineering (PCCOE), Pune • Autonomous Institute, SPPU",
    date: "2023 – 2027",
    details: [
      "CGPA: 6.54 / 10 (up to 6th semester).",
      "Focus areas: ADAS Perception & Control, Embedded Systems, Computer Vision, and Applied Edge/Local AI.",
      "Relevant Coursework: Signal Processing, Control Systems, Embedded Systems, Real-Time Operating Systems.",
      "Leadership: President of IEN-IIC PCCOE, Innovation Ambassador (IIC), Former Member of NSS-PCCOE and ISR-PCCOE.",
    ],
  },
  {
    id: "edu-hsc",
    category: "EDUCATION",
    title: "Maharashtra Higher Secondary Certificate (HSC)",
    subtitle: "G.D. Sawant Junior College, Nashik",
    date: "2023",
    details: [
      "Completed senior secondary education under the Maharashtra State Board in Nashik.",
    ],
  },
  {
    id: "edu-ssc",
    category: "EDUCATION",
    title: "Maharashtra Secondary School Certificate (SSC)",
    subtitle: "Shree Swaminarayan School, Nashik",
    date: "2021",
    details: [
      "Completed secondary schooling under the Maharashtra State Board in Nashik.",
    ],
  },
  {
    id: "cert-onramps",
    category: "MATHWORKS CREDENTIAL",
    title: "MathWorks Onramps: MATLAB & Simulink",
    subtitle: "MathWorks",
    date: "2024",
    details: [
      "Foundational proficiency in MATLAB numerical workflows, scripting, data analysis, and graphical Model-Based Design in Simulink.",
    ],
  },
  {
    id: "cert-control-stateflow",
    category: "MATHWORKS CREDENTIAL",
    title: "Control Design with Simulink, Stateflow & Simulink Fundamentals",
    subtitle: "MathWorks",
    date: "2025",
    details: [
      "PID/LQR controller design and response tuning in Simulink alongside finite-state machine modeling in Stateflow for ADAS ACC/AEB arbitration logic.",
    ],
  },
  {
    id: "cert-linux",
    category: "SYSTEMS CERTIFICATE",
    title: "Linux Foundation Certification",
    subtitle: "The Linux Foundation",
    date: "2025",
    details: [
      "Core competency in Linux environments, Bash scripting, process administration, file-system permissions, and CLI automation.",
    ],
  },
  {
    id: "cert-simscape",
    category: "MATHWORKS CREDENTIAL",
    title: "Simscape Certification",
    subtitle: "MathWorks",
    date: "2026",
    details: [
      "Multidomain physical systems modeling within Simulink covering mechanical, electrical, acoustic, and thermal domains.",
    ],
  },
  {
    id: "cert-multibody",
    category: "MATHWORKS CREDENTIAL",
    title: "Multibody Simulation",
    subtitle: "MathWorks",
    date: "2026",
    details: [
      "3D rigid-body mechanical modeling, joint constraints, force-vector configuration, and quadcopter/robotic linkage simulation.",
    ],
  },
];

export default function EducationCertifications() {
  const [expandedId, setExpandedId] = useState<string | null>("edu-btech");

  const toggleItem = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="credentials"
      className="relative py-28 md:py-36 px-6 md:px-16 lg:pl-48 w-full bg-background-dark select-none"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="h-[1px] w-12 bg-accent-gold" />
          <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
            05 / EDUCATION &amp; CERTIFICATIONS
          </h2>
        </div>

        {/* Accordion List Wrapper */}
        <div className="border-t border-text-cream/10">
          {items.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="border-b border-text-cream/10"
              >
                {/* Accordion Trigger Head */}
                <button
                  onClick={() => toggleItem(item.id)}
                  data-hover="pointer"
                  className="w-full flex items-center justify-between py-6 md:py-8 text-left focus:outline-none group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full pr-4 items-center">
                    {/* Category Label */}
                    <div className="md:col-span-3">
                      <span className="font-mono text-[9px] tracking-widest text-accent-gold bg-accent-gold/10 border border-accent-gold/20 px-3 py-1 rounded-full uppercase">
                        {item.category}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="md:col-span-6">
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight font-display text-text-cream group-hover:text-accent-orange transition-colors duration-300 uppercase">
                        {item.title}
                      </h3>
                      <p className="text-[11px] font-mono text-text-muted mt-1">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Date */}
                    <div className="md:col-span-3 text-left md:text-right">
                      <span className="font-mono text-xs tracking-wider text-text-muted">
                        {item.date}
                      </span>
                    </div>
                  </div>

                  {/* Icon Indicator */}
                  <div className="flex-shrink-0 ml-4">
                    <div className="w-8 h-8 rounded-full border border-text-cream/10 flex items-center justify-center text-text-muted group-hover:border-text-cream group-hover:text-text-cream transition-colors duration-300">
                      {isExpanded ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded Content Box */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-0 md:pl-[25%] pr-4">
                        <ul className="space-y-3">
                          {item.details.map((detail, idx) => (
                            <motion.li
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.08, duration: 0.3 }}
                              key={idx}
                              className="text-xs sm:text-sm text-text-muted leading-relaxed font-light list-disc list-inside marker:text-accent-gold"
                            >
                              {detail}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
