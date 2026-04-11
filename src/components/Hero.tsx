import { DividerEdge } from "../App";
import { T } from "../lib/consts";
import bg_2 from "../assets/bg.jpg";
import pattern from "../assets/pattern.png";
import { motion } from "motion/react";

export function Hero() {
  return (
    <>
      <section
        className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden"
        style={{ background: T.black }}
      >
        {/* BG IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${bg_2})` }}
        />

        {/* PATTERN */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.08]"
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
            background: `linear-gradient(to bottom, ${T.black}95 0%, ${T.dark}60 50%, ${T.black}ee 100%)`,
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 px-6 md:px-8 py-8">
          {/* TOP LABEL */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-10 px-6 py-2"
            style={{
              border: `1px solid ${T.gold}45`,
            }}
          >
            <div style={{ width: 28, height: 1, background: `${T.gold}70` }} />

            <span
              className="uppercase text-[0.6rem] md:text-[0.68rem]"
              style={{
                fontFamily: T.condensed,
                letterSpacing: ".22em",
                color: T.goldLt,
              }}
            >
              Bar &amp; Eventos — Abaetetuba, Pará
            </span>

            <div style={{ width: 28, height: 1, background: `${T.gold}70` }} />
          </motion.div>

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div
              className="text-[clamp(4.5rem,22vw,7rem)] md:text-[clamp(6rem,14vw,11rem)]"
              style={{
                fontFamily: T.display,
                color: T.white,
                lineHeight: 1,
              }}
            >
              MALOCA
            </div>

            <div
              className="mt-[-0.15em] text-[clamp(1.6rem,8vw,2.8rem)] md:text-[clamp(2.2rem,5vw,4rem)]"
              style={{
                fontFamily: T.display,
                color: T.greenLight,
                letterSpacing: ".25em",
              }}
            >
              BELA VISTA
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <DividerEdge topColor={T.black} botColor={T.white} />
    </>
  );
}
