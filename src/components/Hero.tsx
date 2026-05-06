import logo_text from "../assets/logo_text.png";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const PLACE_IMAGE =
  "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?q=80&w=2070&auto=format&fit=crop";

const GOLD = "rgba(201,169,110,1)";
const GOLD_DIM = "rgba(201,169,110,0.35)";
const GOLD_FAINT = "rgba(201,169,110,0.15)";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#08090a" }}
    >
      {/* ── PARALLAX PHOTO ─────────────────────────────── */}
      <motion.div
        className="absolute inset-0 w-full h-[115%] -top-[5%]"
        style={{ y: imageY }}
      >
        <img
          src={PLACE_IMAGE}
          alt="Celeste o Restaurante"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* ── VIGNETTE OVERLAY ───────────────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: overlayOpacity,
          background: `
            radial-gradient(ellipse at center, transparent 10%, rgba(8,9,10,0.72) 100%),
            linear-gradient(to bottom, rgba(8,9,10,0.5) 0%, rgba(8,9,10,0.2) 45%, rgba(8,9,10,0.75) 100%)
          `,
        }}
      />

      {/* ── MAIN CONTENT ────────────────────────────────── */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-7"
        style={{ y: contentY }}
      >
        {/* Top ornament */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div
            className="w-12 h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${GOLD_DIM})`,
            }}
          />
          <div className="w-1 h-1 rotate-45" style={{ background: GOLD_DIM }} />
          <div
            className="w-12 h-px"
            style={{
              background: `linear-gradient(to left, transparent, ${GOLD_DIM})`,
            }}
          />
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.7, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 40px ${GOLD_FAINT})` }}
        >
          <img
            src={logo_text}
            alt="Celeste o Restaurante"
            className="w-[clamp(16rem,52vw,32rem)]"
            style={{ filter: "brightness(1.08) sepia(0.15)" }}
          />
        </motion.div>

        {/* Divider with diamond */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="w-20 h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${GOLD})`,
            }}
          />
          <div
            className="w-1.5 h-1.5 rotate-45 border"
            style={{ borderColor: GOLD }}
          />
          <div
            className="w-20 h-px"
            style={{
              background: `linear-gradient(to left, transparent, ${GOLD})`,
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
