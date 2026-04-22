import { DividerEdge } from "../App";
import pattern from "../assets/pattern.svg";
import { motion } from "motion/react";

export function Hero() {
  return (
    <>
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-black">
        {/* GRADIENT */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--color-dark) 95%, transparent) 0%, color-mix(in srgb, var(--color-brand-dark) 60%, transparent) 50%, color-mix(in srgb, var(--color-brand-dark) 94%, transparent) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage: `url(${pattern})`,
            backgroundRepeat: "repeat",
            backgroundSize: "800px",
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 px-6 md:px-8 py-8">
          {/* TOP LABEL */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-10 px-6 py-2 border border-accent"
          >
            <div className="h-px w-7 bg-accent" />
            <span className="font-condensed uppercase text-[0.6rem] md:text-[0.68rem] tracking-[.22em] text-accent-lt">
              Bar &amp; Eventos — Abaetetuba, Pará
            </span>
            <div className="h-px w-7 bg-accent" />
          </motion.div>

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col items-center"
          >
            {/* MALOCA */}
            <div
              className="font-display text-white text-[clamp(5.5rem,26vw,7rem)] md:text-[clamp(6rem,14vw,11rem)]"
              style={{ lineHeight: 1 }}
            >
              MALOCA
            </div>

            {/* ACCENT LINE */}
            <div
              className="w-full h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent, var(--color-accent) 30%, var(--color-accent) 70%, transparent)",
              }}
            />

            <div className="font-display text-accent tracking-[.25em] text-[clamp(2rem,10vw,2.8rem)] md:text-[clamp(2rem,4vw,3rem)]">
              VILA BAR
            </div>
          </motion.h1>
        </div>
        <div className="absolute -bottom-5 left-0 h-10 w-full">
          <DividerEdge topColor="var(--color-white)" botColor="" flip />
        </div>
      </section>
    </>
  );
}
