"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  // Image reveal transition variants
  const imageRevealVariants = {
    hidden: { width: "100%" },
    visible: {
      width: "0%",
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        delay: 0.2,
      },
    },
  };

  const imageScaleVariants = {
    hidden: { scale: 1.2 },
    visible: {
      scale: 1.0,
      transition: {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center py-28 md:py-36 px-6 md:px-16 lg:pl-48 bg-background-dark select-none"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Section Header */}
        <div className="col-span-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
            variants={fadeUpVariants}
            className="flex items-center gap-4"
          >
            <span className="h-[1px] w-12 bg-accent-gold" />
            <h2 className="font-mono text-xs md:text-sm tracking-[0.35em] text-accent-gold uppercase">
              01 / ABOUT & PHILOSOPHY
            </h2>
          </motion.div>
        </div>

        {/* Content Block */}
        <div className="col-span-12 lg:col-span-10 flex flex-col gap-10">
          
          {/* Profile Image & Header Block (Side-by-side on desktop) */}
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            
            {/* Profile Image with mask and grayscale hover reveal */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative w-44 h-44 md:w-52 md:h-52 rounded-md overflow-hidden bg-zinc-900 border border-text-cream/10 flex-shrink-0"
            >
              {/* Image Reveal Mask Overlay */}
              <motion.div
                variants={imageRevealVariants}
                className="absolute inset-0 bg-accent-orange z-20"
              />
              
              {/* Scale & Image element */}
              <motion.div
                variants={imageScaleVariants}
                className="w-full h-full"
              >
                <Image
                  src="/images/profile.jpg"
                  alt="Shreyash Kadam"
                  fill
                  priority
                  sizes="(max-width: 768px) 176px, 208px"
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
            </motion.div>

            {/* Heading Block */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUpVariants}
              className="flex flex-col gap-4 text-center md:text-left"
            >
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight font-display uppercase">
                THE CONVERGENCE OF PERCEPTION, EDGE AI &amp; HARDWARE.
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-[10px] font-mono text-text-muted mt-1">
                <span>LOCATION: PUNE, MAHARASHTRA, INDIA</span>
                <span>B.TECH (E&amp;TC): 2023 – 2027</span>
                <span>CGPA: 6.54 / 10 (6TH SEM)</span>
              </div>
            </motion.div>

          </div>

          {/* Main Professional summary description */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants}
            className="flex flex-col gap-6 max-w-4xl"
          >
            <p className="text-base md:text-lg text-text-cream/80 font-light leading-relaxed">
              Final-year Electronics &amp; Telecommunication Engineering student (B.Tech, 2027) seeking a Graduate Engineer Trainee / Associate Engineer role in ADAS, embedded systems, computer vision, and applied AI. Built LiDAR-camera sensor fusion with YOLOv8, PI-based ACC and AEB validated by SIL testing in CARLA, and edge-optimized AI systems (ONNX Runtime). Proficient in Python, PyTorch, MATLAB, Simulink, and Stateflow.
            </p>
          </motion.div>

          {/* Leadership Narrative block - Elegant Serif style */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants}
            className="relative border-l border-accent-gold/25 pl-6 md:pl-8 py-2 flex flex-col gap-4 max-w-4xl"
          >
            <span className="absolute top-0 left-0 w-[2px] h-10 bg-accent-gold" />
            
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-accent-gold uppercase">
              {"// LEADERSHIP & INVOLVEMENT"}
            </h4>

            <p className="text-xl md:text-2xl font-serif-custom italic text-accent-gold leading-snug font-medium">
              &ldquo;Serving as President of IEN-IIC PCCOE (Innovation and Entrepreneurship Cell) and Innovation Ambassador at the Institution&apos;s Innovation Council (2025 – Present). Participant in Smart India Hackathon, Avishkar, and Model United Nations, and former member of NSS-PCCOE and ISR-PCCOE.&rdquo;
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
