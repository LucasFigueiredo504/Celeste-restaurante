import { useRef } from "react";
import { motion, useInView } from "motion/react";

import divider from "./assets/divider.svg";
import { Footer } from "./components/Footer";
import { Info } from "./components/Info";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Navbar } from "./components/Navbar";
import { DeliveryCTA } from "./components/DeliveryCTA";

/* ─── Google Fonts ─────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Barlow:wght@300;400;500&display=swap";
document.head.appendChild(fontLink);

/* ─── Types ─────────────────────────────────────────── */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}

/* ─── Reveal ────────────────────────────────────────── */
export function Reveal({ children, delay = 0, y = 20 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.8, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── EtiquetaLabel ─────────────────────────────────── */
export function EtiquetaLabel({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3 mb-5">
      <div className={`h-px w-6 opacity-70 ${dark ? "bg-gold" : "bg-gold"}`} />
      <span
        className={`font-condensed text-xs font-semibold uppercase tracking-[.28em] ${
          dark ? "text-brand-mid" : "text-brand-mid"
        }`}
      >
        {children}
      </span>
      <div className={`h-px w-6 opacity-70 ${dark ? "bg-gold" : "bg-gold"}`} />
    </div>
  );
}

/* ─── DividerEdge ───────────────────────────────────── */
export function DividerEdge({
  topColor,
  botColor,
  flip = false,
}: {
  topColor: string;
  botColor: string;
  flip?: boolean;
}) {
  return (
    <div
      className="w-full relative"
      style={{ height: 20, background: botColor }}
    >
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: topColor,
          WebkitMaskImage: `url(${divider})`,
          WebkitMaskRepeat: "repeat-x",
          WebkitMaskSize: "auto 100%",
          WebkitMaskPosition: "center",
          maskImage: `url(${divider})`,
          maskRepeat: "repeat-x",
          maskSize: "auto 100%",
          maskPosition: "center",
          transform: flip ? "scaleY(-1)" : "none",
          transformOrigin: "center",
        }}
      />
    </div>
  );
}

/* ─── App ───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="font-body bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <DeliveryCTA />
      <Testimonials />
      <Info />
      <Footer />
    </div>
  );
}
