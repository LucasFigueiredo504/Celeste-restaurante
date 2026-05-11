import logo_text from "../assets/logo_text.png";
import bg from "../assets/bg_celest.jpg";
import sun from "../assets/sun.svg";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const GOLD = "rgba(201,169,110,1)";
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
          src={bg}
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

      <img
        src={sun}
        alt=""
        aria-hidden
        className="absolute pointer-events-none opacity-60
    -bottom-50 left-1/2 sm:-bottom-60 -translate-x-1/2 w-[500px]
    md:-bottom-80 md:-left-80 md:translate-x-0 md:w-[800px]"
      />

      {/* ── MAIN CONTENT ────────────────────────────────── */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-7"
        style={{ y: contentY }}
      >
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
