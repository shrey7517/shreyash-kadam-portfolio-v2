"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ProjectMetric {
  label: string;
  value: string;
}

interface ProjectData {
  id: string;
  number: string;
  subtitle: string;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  imageB?: string;
  labelA?: string;
  labelB?: string;
  bgColor: string;
  layout: "standard" | "split" | "telemetry";
  telemetryTitle?: string;
  telemetryBadge?: string;
  telemetryStages?: string[];
  telemetryMetrics?: ProjectMetric[];
}

const projects: ProjectData[] = [
  {
    id: "project-1",
    number: "01",
    subtitle: "ACADEMIC PROJECT • INDUSTRY INPUT: MATHWORKS",
    title: "Integrated LiDAR-Vision ADAS for Intelligent Speed & Collision Control",
    description:
      "Fused YOLOv8 camera detections with 3D LiDAR point-cloud clustering to improve obstacle detection accuracy by 15% over single-sensor baselines, with a custom PI-based ACC/AEB arbitration layer validated via SIL testing in CARLA.",
    highlights: [
      "±5–10 cm distance tolerance and ~91% tracking accuracy at 30–35 ms latency with a 2.5 s Time-to-Collision (TTC) threshold.",
      "Custom PI-based ACC & AEB arbitration (20–80 km/h); CARLA SIL testing achieved sub-150 ms AEB activation and 11–12 m stopping distance from 40 km/h.",
    ],
    tech: ["YOLOv8", "LiDAR-Camera Fusion", "CARLA", "PI Control", "ACC / AEB", "SIL Testing", "Open3D"],
    image: "/images/ADAS project output 1.png",
    imageB: "/images/ADAS project output 2.png",
    labelA: "LIDAR POINT-CLOUD",
    labelB: "VISION CORRELATION",
    bgColor: "#050507",
    layout: "split",
  },
  {
    id: "project-2",
    number: "02",
    subtitle: "MINI PROJECT • APPLIED AIML",
    title: "AgriEye: Active-Perception Agricultural Drone (Cloud AI & IoT)",
    description:
      "Built a FastAPI cloud server ingesting images from drones, ESP32-CAM, Raspberry Pi, or phones that evaluates image quality and calibrated confidence to accept, re-inspect from a new viewpoint, escalate, or discard each observation.",
    highlights: [
      "Trained ConvNeXt-Tiny on 29,541 images across 9 symptom groups and 95 disease labels, reaching 83.0% accuracy (0.820 macro-F1) on a field-only test set (ECE reduced from 0.134 to 0.030).",
      "Distilled & INT8-quantized to MobileNetV4 (ONNX Runtime): model size reduced from 111.7 MB to 9.3 MB and CPU inference from 222.8 ms to 10.0 ms per image (22× faster), with 5 m UTM grid fusion.",
    ],
    tech: ["FastAPI", "ConvNeXt-Tiny", "MobileNetV4", "ONNX Runtime (INT8)", "ESP32-CAM", "Raspberry Pi", "SQLite"],
    bgColor: "#060d0b",
    layout: "telemetry",
    telemetryTitle: "ACTIVE-PERCEPTION LOOP",
    telemetryBadge: "INT8 ONNX • 22× FASTER",
    telemetryStages: [
      "01 / Edge Capture (Drone RGB • ESP32-CAM • Pi • Phone)",
      "02 / OpenCV Quality Gate + Two-Head Classifier (9 Symptoms / 95 Labels)",
      "03 / Temperature Scaling (T = 0.564) → ACCEPT / REINSPECT / ESCALATE",
      "04 / 5 m × 5 m UTM Grid Fusion + GeoJSON & Alert Pipeline",
    ],
    telemetryMetrics: [
      { label: "MODEL SIZE", value: "111.7 → 9.3 MB" },
      { label: "CPU LATENCY", value: "222.8 → 10.0 ms" },
      { label: "FIELD ACCURACY", value: "83.0%" },
      { label: "HIGH-CONF HALF", value: "96.5%" },
    ],
  },
  {
    id: "project-3",
    number: "03",
    subtitle: "GENERATIVE AI CAPSTONE • DEPT. OF CSE (AI & ML)",
    title: "FRIDAY: Local-First Voice-Driven Generative AI Desktop Assistant",
    description:
      "Built a fully on-device assistant on Apple M2 (8 GB) using a local LLM (Ollama, Qwen3), faster-whisper (with Silero VAD & confidence-gated second pass), and Kokoro TTS, operating with zero cloud dependency.",
    highlights: [
      "Cut file-search latency from 7.94 s to under 0.3 s using an SQLite FTS5 + macOS Spotlight index; reduced LLM calls per unmatched action from up to four to one (zero when cached) with a Claim Guard blocking unverified actions.",
      "Trained a 0.61 MB INT8 ONNX CNN emotion model on FER-2013 (65.7% accuracy, 0.624 macro-F1 vs 52.5% / 0.431 reference) plus English/Hinglish/Hindi/Marathi mood understanding; verified with 13,156 automated tests.",
    ],
    tech: ["Ollama (Qwen3)", "faster-whisper", "Kokoro TTS", "SQLite FTS5", "ONNX Runtime", "PyTorch", "FastAPI"],
    bgColor: "#080b14",
    layout: "telemetry",
    telemetryTitle: "FRIDAY // ON-DEVICE CORE",
    telemetryBadge: "APPLE M2 8 GB • ZERO CLOUD",
    telemetryStages: [
      "01 / Silero VAD (800 ms) + Confidence-Gated Whisper (base → small)",
      "02 / Understanding Layer (References, Clarifications, Mood in 4 Languages)",
      "03 / Deterministic Router → Decision Cache → Single Qwen3 JSON Call",
      "04 / Risk Policy (217 Tools) + Claim Guard + Kokoro Voice Synthesis",
    ],
    telemetryMetrics: [
      { label: "CONTENT SEARCH", value: "7.94 s → <0.3 s" },
      { label: "FER-2013 CNN", value: "65.7% (0.61 MB)" },
      { label: "LLM CALLS / ACT", value: "4 → 1 (0 CACHED)" },
      { label: "TEST SUITE", value: "13,156 PASSING" },
    ],
  },
  {
    id: "project-4",
    number: "04",
    subtitle: "ACADEMIC PROJECT • DEPT. OF E&TC, PCCOE",
    title: "EST: Web-Based Entrepreneur Skill Assessment Platform",
    description:
      "Developed a web platform aligned with the European EntreComp framework using React, serverless microservices on Vercel, Firebase Authentication, and Cloud Firestore—also documented in an IEEE-style study detailing a FastAPI + Supabase PostgreSQL (RLS) + DeepSeek LLM & anti-cheat architecture.",
    highlights: [
      "Supports a four-section psychometric battery (Sentence Completion, Forced-Choice Paired Comparison, TAT Image Stories, and Twenty Statements Essay) mapped to EntreComp competence areas.",
      "Includes institutional cohort analytics for IEN-IIC PCCOE, scoring-integrity verification (distinguishing unanswered vs incorrect items), and AI-assisted narrative rationale.",
    ],
    tech: ["React", "Firebase", "Vercel", "FastAPI", "Supabase PostgreSQL", "DeepSeek LLM", "EntreComp"],
    image: "/images/EST Portal Project.png",
    bgColor: "#120914",
    layout: "standard",
  },
  {
    id: "project-5",
    number: "05",
    subtitle: "SIMULATION & CONTROL • MATLAB / SIMULINK",
    title: "Dual-Mode Propulsion Quadcopter & Satellite Link Simulation",
    description:
      "Simulated a dual-mode propulsion quadcopter with keypad control and satellite communication subsystems in MATLAB and Simulink, implementing 3-axis PID/LQR attitude stabilization and EKF state estimation.",
    highlights: [
      "Synthesized dynamic aerospace parameters for a 70 kg planetary observation drone platform with <1° steady-state tracking error under aerodynamic disturbances.",
      "Fused multi-sensor telemetry through a customized Extended Kalman Filter (EKF) within strict computational constraints.",
    ],
    tech: ["MATLAB", "Simulink", "PID / LQR Control", "EKF", "System Identification"],
    image: "/images/drone_project.jpg",
    bgColor: "#070e0a",
    layout: "standard",
  },
  {
    id: "project-6",
    number: "06",
    subtitle: "EMBEDDED SYSTEMS • ARDUINO & STM32 TINYML",
    title: "Automation, Relay Control & Embedded Audio Hardware",
    description:
      "Built Arduino-based low-light motion detection and clap-activated magnetic relay control hardware with acoustic signal conditioning and Embedded C event handlers, alongside TinyML embedded audio classification on STM32.",
    highlights: [
      "Clap-controlled AC load switching circuit featuring acoustic signal conditioning and isolated magnetic relay actuation.",
      "Low-power Embedded C motion-alert pipeline and TinyML audio-classification workflow targeting STM32 microcontrollers.",
    ],
    tech: ["Arduino", "Embedded C", "STM32", "TinyML", "Signal Conditioning", "Relay Interfacing"],
    image: "/images/Clap Switch project.jpg",
    imageB: "/images/Motion detection project.jpg",
    labelA: "CLAP CONTROL",
    labelB: "MOTION DETECTION",
    bgColor: "#141008",
    layout: "split",
  },
];

export default function ProjectShowcase() {
  const [activeBg, setActiveBg] = useState(projects[0].bgColor);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = containerRef.current?.querySelectorAll(".project-section");
    if (!sections) return;

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const projectId = entry.target.getAttribute("data-id");
          const project = projects.find((p) => p.id === projectId);
          if (project) {
            setActiveBg(project.bgColor);
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id="projects"
      ref={containerRef}
      style={{ backgroundColor: activeBg }}
      className="relative transition-colors duration-1000 ease-out select-none lg:pl-48"
    >
      {/* Section Header */}
      <div className="w-full pt-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <span className="h-[1px] w-12 bg-accent-gold" />
          <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
            03 / ENGINEERING PROJECTS
          </h2>
        </div>
      </div>

      {/* Projects List */}
      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

interface ProjectItemProps {
  project: ProjectData;
}

function ProjectItem({ project }: ProjectItemProps) {
  return (
    <section
      data-id={project.id}
      className="project-section min-h-[85vh] w-full flex items-center py-20 md:py-28 px-6 md:px-16 border-b border-text-cream/5"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Side: Project Details */}
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
          <div className="flex items-center gap-3 flex-wrap mb-3">
            <span className="font-mono text-xs tracking-widest text-accent-orange font-semibold">
              [ {project.number} ]
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent-gold/80 uppercase">
              {project.subtitle}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold tracking-tighter leading-[1.05] font-display uppercase mb-6 text-text-cream">
            {project.title}
          </h3>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] md:text-xs tracking-wider px-3 py-1 bg-text-cream/5 border border-text-cream/10 rounded-full text-accent-gold"
              >
                {t}
              </span>
            ))}
          </div>

          <p className="text-sm md:text-base text-text-cream/80 font-light leading-relaxed max-w-xl mb-4">
            {project.description}
          </p>

          <ul className="space-y-2 max-w-xl">
            {project.highlights.map((bullet, idx) => (
              <li
                key={idx}
                className="text-xs md:text-sm text-text-muted font-light leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-accent-orange"
              >
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Showcase Media / Architecture Telemetry Card */}
        <div className="col-span-12 lg:col-span-6 flex justify-center order-1 lg:order-2">
          {project.layout === "split" && project.image && project.imageB ? (
            <div className="grid grid-cols-2 gap-4 w-full aspect-[4/3]">
              <div
                data-hover="project"
                data-hover-text="VIEW"
                className="group relative h-full rounded-md overflow-hidden bg-zinc-900 border border-text-cream/10"
              >
                <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20" />
                <div className="absolute inset-0">
                  <Image
                    src={project.image}
                    alt={`${project.title} - Image A`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-contain transition-all duration-700 filter grayscale blur-[1px] opacity-75 group-hover:blur-none group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 ease-out"
                  />
                </div>
                <div className="absolute bottom-3 left-3 z-10 font-mono text-[9px] text-text-cream/70 bg-black/60 px-2 py-0.5 rounded border border-text-cream/5">
                  {project.labelA || "IMAGE A"}
                </div>
              </div>

              <div
                data-hover="project"
                data-hover-text="VIEW"
                className="group relative h-full rounded-md overflow-hidden bg-zinc-900 border border-text-cream/10"
              >
                <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20" />
                <div className="absolute inset-0">
                  <Image
                    src={project.imageB}
                    alt={`${project.title} - Image B`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-contain transition-all duration-700 filter grayscale blur-[1px] opacity-75 group-hover:blur-none group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 ease-out"
                  />
                </div>
                <div className="absolute bottom-3 left-3 z-10 font-mono text-[9px] text-text-cream/70 bg-black/60 px-2 py-0.5 rounded border border-text-cream/5">
                  {project.labelB || "IMAGE B"}
                </div>
              </div>
            </div>
          ) : project.layout === "telemetry" ? (
            <div
              data-hover="project"
              data-hover-text="SYSTEM"
              className="w-full rounded-md bg-zinc-950/90 border border-text-cream/15 p-6 md:p-7 flex flex-col justify-between gap-6 shadow-2xl"
            >
              {/* Top status bar */}
              <div className="flex items-center justify-between gap-3 border-b border-text-cream/10 pb-4 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-accent-orange" />
                  <span className="font-mono text-xs tracking-[0.2em] text-text-cream uppercase">
                    {project.telemetryTitle}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-widest px-2.5 py-1 rounded bg-accent-orange/10 border border-accent-orange/30 text-accent-orange uppercase">
                  {project.telemetryBadge}
                </span>
              </div>

              {/* Pipeline stages */}
              <div className="space-y-2.5">
                {project.telemetryStages?.map((stage) => (
                  <div
                    key={stage}
                    className="font-mono text-[11px] sm:text-xs text-text-cream/80 bg-text-cream/[0.03] border border-text-cream/10 rounded px-3.5 py-2.5"
                  >
                    {stage}
                  </div>
                ))}
              </div>

              {/* Key Benchmark Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-text-cream/10">
                {project.telemetryMetrics?.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded bg-black/40 border border-text-cream/10 p-3"
                  >
                    <p className="font-mono text-[9px] tracking-[0.2em] text-text-muted uppercase">
                      {metric.label}
                    </p>
                    <p className="font-mono text-sm sm:text-base font-bold text-text-cream mt-1">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              data-hover="project"
              data-hover-text="VIEW"
              className="group relative w-full aspect-[4/3] rounded-md overflow-hidden bg-zinc-900 border border-text-cream/10"
            >
              <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20" />
              {project.image && (
                <div className="absolute inset-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={project.number === "01"}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain transition-all duration-700 filter grayscale blur-[2px] opacity-75 group-hover:blur-none group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 ease-out"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-accent-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none mix-blend-overlay" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
