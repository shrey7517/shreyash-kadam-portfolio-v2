"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hoveredType, setHoveredType] = useState<string | null>(null);
  const [hoverText, setHoverText] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for smooth tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring settings for organic inertial lag (Obys style)
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only activate cursor if the device has a mouse
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    const timer = setTimeout(() => setIsVisible(true), 0);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Event delegation checking parents up to 4 levels
      let currentEl: HTMLElement | null = target;
      let depth = 0;
      
      while (currentEl && depth < 4) {
        if (
          currentEl.tagName === "A" || 
          currentEl.tagName === "BUTTON" || 
          currentEl.classList.contains("interactive") || 
          currentEl.hasAttribute("data-hover")
        ) {
          const type = currentEl.getAttribute("data-hover") || "pointer";
          const text = currentEl.getAttribute("data-hover-text");
          
          setHoveredType(type);
          if (text) setHoverText(text);
          return;
        }
        currentEl = currentEl.parentElement;
        depth++;
      }
    };

    const handleMouseOut = () => {
      setHoveredType(null);
      setHoverText(null);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  // Variants based on hover states
  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: "#f5f5f3",
      mixBlendMode: "difference" as const,
    },
    pointer: {
      width: 48,
      height: 48,
      backgroundColor: "transparent",
      border: "1.5px solid #f5f5f3",
      mixBlendMode: "difference" as const,
    },
    project: {
      width: 100,
      height: 100,
      backgroundColor: "#f5f5f3",
      color: "#0a0a0a",
      mixBlendMode: "normal" as const,
    },
    magnetic: {
      width: 60,
      height: 60,
      backgroundColor: "transparent",
      border: "1.5px solid #ff5e3a",
      mixBlendMode: "normal" as const,
    }
  };

  const activeVariant = hoveredType ? (variants[hoveredType as keyof typeof variants] ? hoveredType : "pointer") : "default";

  return (
    <>
      {/* Outer follow-ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center text-[10px] font-bold tracking-widest uppercase overflow-hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={activeVariant}
        variants={variants}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 300,
          mass: 0.2
        }}
      >
        {hoverText && activeVariant === "project" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center font-sans tracking-widest font-black text-xs"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>

      {/* Tiny immediate center point (follows cursor exactly without spring for pixel precision) */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-text-cream rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveredType ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
