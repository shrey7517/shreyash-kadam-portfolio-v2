import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif-custom",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shreyash Kadam — ADAS, Embedded Systems, Computer Vision & Applied AI",
  description:
    "Portfolio of Shreyash Kadam, a final-year Electronics & Telecommunication Engineering student (B.Tech, 2027) specializing in ADAS sensor fusion, embedded systems, computer vision, and local/edge applied AI.",
  keywords: [
    "ADAS",
    "Embedded Systems",
    "Computer Vision",
    "Applied AI",
    "YOLOv8",
    "Sensor Fusion",
    "CARLA",
    "SIL Testing",
    "ONNX Runtime",
    "Local LLM",
    "MATLAB",
    "Simulink",
    "Stateflow",
    "STM32",
    "TinyML",
    "FastAPI",
  ],
  authors: [{ name: "Shreyash Kadam" }],
  openGraph: {
    title: "Shreyash Kadam — ADAS, Embedded Systems, Computer Vision & Applied AI",
    description:
      "Portfolio highlighting ADAS perception and control, edge-optimized computer vision, local-first generative AI, and embedded systems engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreyash Kadam — ADAS, Embedded Systems, Computer Vision & Applied AI",
    description: "Portfolio of Shreyash Kadam (B.Tech E&TC, 2027).",
  },
};

export default function RootLayout({
  children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${cormorantGaramond.variable} scroll-smooth`}
    >
      <body className="bg-background-dark text-text-cream font-sans selection:bg-accent-orange selection:text-background-dark antialiased">
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
