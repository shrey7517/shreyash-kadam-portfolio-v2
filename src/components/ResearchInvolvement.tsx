"use client";

import { motion } from "framer-motion";

interface ResearchEntry {
  index: string;
  tag: string;
  title: string;
  venue: string;
  summary: string;
}

interface InvolvementEntry {
  role: string;
  organization: string;
  period: string;
}

const researchWorks: ResearchEntry[] = [
  {
    index: "R-01",
    tag: "GENERATIVE AI CAPSTONE • 2026–2027",
    title:
      "FRIDAY: A Local-First Voice-Driven Generative AI Desktop Assistant with Grounded Actions and Emotion-Aware Interaction",
    venue: "Dept. of CSE (AI & ML), PCCOE Pune",
    summary:
      "On-device voice assistant for Apple Silicon (8 GB) combining confidence-gated faster-whisper, Qwen3 (Ollama), SQLite FTS5 + Spotlight content search (<0.3 s), Claim Guard verification, and a 0.61 MB INT8 ONNX facial-emotion CNN (65.7% accuracy on FER-2013; 13,156 tests passing).",
  },
  {
    index: "R-02",
    tag: "VSEC APPLIED AIML • 2026–2027",
    title:
      "AgriEye: Autonomous Active-Perception Agricultural Drone for Intelligent Crop Inspection",
    venue: "Dept. of E&TC, PCCOE Pune",
    summary:
      "Calibrated cloud-IoT crop diagnosis pipeline trained on 29,541 images (9 symptom groups, 95 disease labels; 83.0% field accuracy, ECE 0.030) with knowledge-distilled INT8 MobileNetV4 compression (111.7 MB → 9.3 MB, 222.8 ms → 10.0 ms CPU inference) and 5 m UTM cell fusion.",
  },
  {
    index: "R-03",
    tag: "CLOUD ARCHITECTURE & PSYCHOMETRICS",
    title:
      "EST: A Secure, AI-Evaluated Cloud Platform for Entrepreneurship Skill Assessment — Architecture, Psychometric Design, and Institutional Evaluation",
    venue: "Dept. of E&TC, PCCOE Pune (IEEE-Style Paper)",
    summary:
      "Maps a four-part psychometric battery (Sentence Completion, Paired Comparison, TAT Image-Imagination, Twenty Statements Test) to the European EntreComp framework using React, FastAPI, Supabase PostgreSQL with RLS, DeepSeek LLM evaluation, and multimodal anti-cheat proctoring.",
  },
  {
    index: "R-04",
    tag: "TINYML & EMBEDDED AUDIO",
    title:
      "Embedded Audio Classification on an STM32 Microcontroller Using a TinyML Workflow",
    venue: "Embedded Systems Research",
    summary:
      "End-to-end TinyML audio-classification pipeline targeting resource-constrained STM32 microcontroller deployment.",
  },
  {
    index: "R-05",
    tag: "AEROSPACE CONTROL & SIMULATION",
    title:
      "Dual-Mode Propulsion Quadcopter Simulation with Keypad Control on MATLAB",
    venue: "Control Systems & MATLAB/Simulink",
    summary:
      "Dynamic 6-DOF modeling, PID/LQR attitude stabilization, and interactive keypad-driven flight simulation in MATLAB/Simulink.",
  },
];

const involvements: InvolvementEntry[] = [
  {
    role: "President",
    organization: "IEN-IIC PCCOE (Innovation and Entrepreneurship Cell)",
    period: "Leadership",
  },
  {
    role: "Innovation Ambassador",
    organization: "Institution's Innovation Council (IIC)",
    period: "2025 – Present",
  },
  {
    role: "Participant",
    organization: "Smart India Hackathon & Avishkar",
    period: "2024 – 2025",
  },
  {
    role: "Participant",
    organization: "Model United Nations (MUN)",
    period: "2025",
  },
  {
    role: "Former Member",
    organization: "NSS-PCCOE & ISR-PCCOE",
    period: "Past Community Service",
  },
];

export default function ResearchInvolvement() {
  return (
    <section
      id="research"
      className="relative py-28 md:py-36 px-6 md:px-16 lg:pl-48 w-full bg-background-dark select-none border-t border-text-cream/5"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-20">
        {/* Research Work Section */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <span className="h-[1px] w-12 bg-accent-gold" />
            <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
              04 / RESEARCH WORK &amp; PUBLICATIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {researchWorks.map((paper, idx) => (
              <motion.article
                key={paper.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="rounded-md border border-text-cream/10 bg-zinc-950/60 p-6 md:p-7 flex flex-col justify-between gap-4 hover:border-accent-orange/40 transition-colors duration-300"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="font-mono text-[10px] tracking-widest text-accent-orange uppercase">
                      [ {paper.index} ]
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-accent-gold/80 uppercase">
                      {paper.tag}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold tracking-tight font-display text-text-cream leading-snug">
                    {paper.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-text-muted font-light leading-relaxed">
                    {paper.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-text-cream/5 font-mono text-[11px] text-accent-gold/70">
                  {paper.venue}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Involvement & Leadership Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <span className="h-[1px] w-12 bg-accent-gold" />
            <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
              INVOLVEMENT &amp; LEADERSHIP
            </h2>
          </div>

          <div className="border-t border-text-cream/10">
            {involvements.map((item) => (
              <div
                key={`${item.role}-${item.organization}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-5 border-b border-text-cream/10 items-center"
              >
                <div className="md:col-span-3 font-mono text-xs tracking-wider text-accent-orange uppercase">
                  {item.role}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base font-medium text-text-cream">
                  {item.organization}
                </div>
                <div className="md:col-span-3 md:text-right font-mono text-xs text-text-muted">
                  {item.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
