"use client";

const marqueeSkills = [
  "Python",
  "PyTorch",
  "YOLOv8",
  "ONNX Runtime",
  "CARLA",
  "MATLAB",
  "Simulink",
  "Stateflow",
  "FastAPI",
  "Ollama",
  "STM32",
  "TinyML",
  "Open3D",
  "Embedded C",
  "ESP32-CAM",
  "React",
];

const skillGroups = [
  {
    category: "PROGRAMMING",
    items: ["Python", "C", "Embedded C", "SQL (SQLite)"],
  },
  {
    category: "ADAS & AUTONOMOUS DRIVING",
    items: [
      "Sensor Fusion (LiDAR-Camera)",
      "Object Detection & Tracking",
      "Time-to-Collision (TTC)",
      "Adaptive Cruise Control (ACC)",
      "Automatic Emergency Braking (AEB)",
      "SIL Testing",
      "CARLA",
    ],
  },
  {
    category: "COMPUTER VISION & AI/ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "YOLOv8",
      "Open3D",
      "ONNX Runtime",
      "Generative AI",
      "LLMs (Ollama)",
      "GANs",
      "Diffusion Models",
      "Speech Recognition",
      "Text-to-Speech",
    ],
  },
  {
    category: "MODELING, SIMULATION & CONTROL",
    items: [
      "MATLAB",
      "Simulink",
      "Stateflow",
      "Simscape",
      "PID / PI Control",
      "CoppeliaSim",
    ],
  },
  {
    category: "EMBEDDED SYSTEMS & IOT",
    items: [
      "Arduino",
      "ESP32-CAM",
      "Raspberry Pi",
      "STM32",
      "TinyML",
      "Sensors",
      "Real-Time Systems",
    ],
  },
  {
    category: "BACKEND, CLOUD & TOOLS",
    items: [
      "FastAPI",
      "REST APIs",
      "Firebase",
      "React",
      "Vercel",
      "Linux",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
];

export default function SkillsMarquee() {
  const doubledSkills = [...marqueeSkills, ...marqueeSkills];

  return (
    <section
      id="skills"
      className="relative w-full py-16 md:py-24 overflow-hidden bg-background-dark select-none flex flex-col justify-center"
    >
      {/* Top Border Indicator */}
      <div className="w-full h-[1px] bg-text-cream/5" />

      {/* Marquee Wrapper */}
      <div className="relative py-8 md:py-12 overflow-hidden flex items-center">
        {/* Shadow overlays for a fading depth-of-field edge effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-48 bg-gradient-to-r from-background-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-48 bg-gradient-to-l from-background-dark to-transparent z-10 pointer-events-none" />

        {/* CSS Scrolling Marquee */}
        <div className="flex animate-marquee whitespace-nowrap">
          {doubledSkills.map((skill, idx) => (
            <div
              key={idx}
              className="flex items-center mx-4 md:mx-8 lg:mx-10"
            >
              <span
                data-hover="pointer"
                className="text-4xl sm:text-6xl lg:text-[5.5vw] font-black tracking-tighter uppercase font-display text-outline-muted hover:text-text-cream transition-all duration-500"
              >
                {skill}
              </span>
              <span className="text-2xl sm:text-4xl lg:text-[3vw] font-light text-accent-gold/40 mx-4 sm:mx-8 lg:mx-10 select-none">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Structured Technical Matrix */}
      <div className="w-full px-6 md:px-16 lg:pl-48 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="h-[1px] w-12 bg-accent-gold" />
            <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
              02 / TECHNICAL CAPABILITIES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-md border border-text-cream/10 bg-zinc-950/60 p-6 flex flex-col gap-4 hover:border-accent-orange/40 transition-colors duration-300"
              >
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-accent-orange uppercase">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] text-text-cream/85 bg-text-cream/5 border border-text-cream/10 px-2.5 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Spoken Languages Row */}
          <div className="mt-6 rounded-md border border-text-cream/10 bg-zinc-950/40 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-accent-gold uppercase">
              LANGUAGES
            </span>
            <div className="flex flex-wrap gap-3 font-mono text-xs text-text-muted">
              <span>English</span>
              <span className="text-text-cream/20">•</span>
              <span>Marathi</span>
              <span className="text-text-cream/20">•</span>
              <span>Hindi</span>
              <span className="text-text-cream/20">•</span>
              <span>German (Basic)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border Indicator */}
      <div className="w-full h-[1px] bg-text-cream/5" />
    </section>
  );
}
