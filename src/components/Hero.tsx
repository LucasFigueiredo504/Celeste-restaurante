import { DividerEdge } from "../App";
import pattern from "../assets/pattern.svg";
import { motion } from "motion/react";

export function Hero() {
  return (
    <>
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-black">
        {/* PATTERN */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.1]"
          style={{
            backgroundImage: `url(${pattern})`,
            backgroundRepeat: "repeat",
            backgroundSize: "800px",
          }}
        />

        {/* GRADIENT */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--color-green-dark) 95%, transparent) 0%, color-mix(in srgb, var(--color-green-dark) 60%, transparent) 50%, color-mix(in srgb, var(--color-black) 94%, transparent) 100%)",
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 px-6 md:px-8 py-8">
          {/* TOP LABEL */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-10 px-6 py-2 border border-gold"
          >
            <div className="h-px w-7 bg-gold" />

            <span className="font-condensed uppercase text-[0.6rem] md:text-[0.68rem] tracking-[.22em] text-gold-lt">
              Bar &amp; Eventos — Abaetetuba, Pará
            </span>

            <div className="h-px w-7 bg-gold" />
          </motion.div>

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div
              className="font-display text-white text-[clamp(4.5rem,22vw,7rem)] md:text-[clamp(6rem,14vw,11rem)]"
              style={{ lineHeight: 1 }}
            >
              MALOCA
            </div>

            <div className="font-display text-green-light mt-[-0.15em] tracking-[.25em] text-[clamp(1.6rem,8vw,2.8rem)] md:text-[clamp(2.2rem,5vw,4rem)]">
              BELA VISTA
            </div>
          </motion.div>
        </div>
      </section>

      <DividerEdge
        topColor="var(--color-black)"
        botColor="var(--color-white)"
      />
    </>
  );
}
