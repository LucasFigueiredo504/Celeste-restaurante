import { DividerEdge } from "../App";
import pattern from "../assets/patters_2.svg";
import logo_text from "../assets/logo_text.png";
import { motion } from "motion/react";

export function Hero() {
  return (
    <>
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-black">
        {/* GRADIENT — warm black with a subtle gold glow at center */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 50%,
                rgba(197, 153, 40, 0.13) 0%,
                transparent 70%
              ),
              linear-gradient(to bottom,
                #0d0b08 0%,
                #131009 50%,
                #0d0b08 100%
              )
            `,
          }}
        />

        {/* PATTERN OVERLAY */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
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
            className="inline-flex items-center gap-3 mb-10 px-6 py-2"
            style={{ border: "1px solid rgba(197,153,40,0.5)" }}
          >
            <div
              className="h-px w-7"
              style={{ background: "rgba(197,153,40,0.7)" }}
            />
            <span
              className="font-condensed uppercase text-[0.6rem] md:text-[0.68rem] tracking-[.22em]"
              style={{ color: "#fef5c0" }}
            >
              Bar &amp; Eventos — Abaetetuba, Pará
            </span>
            <div
              className="h-px w-7"
              style={{ background: "rgba(197,153,40,0.7)" }}
            />
          </motion.div>

          {/* LOGO IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col items-center"
          >
            <img
              src={logo_text}
              alt="Mirante Gastropub"
              className="w-[clamp(18rem,80vw,36rem)] md:w-[clamp(20rem,40vw,42rem)]"
            />
          </motion.div>
        </div>

        <div className="absolute -bottom-5 left-0 h-10 w-full">
          <DividerEdge topColor="var(--color-white)" botColor="" flip />
        </div>
      </section>
    </>
  );
}
