import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useState } from "react";
import { EtiquetaLabel } from "../App";
import { motion, AnimatePresence } from "motion/react";
import pattern from "../assets/patters_2.svg";
import type { Testimonial } from "../types/types";

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Jacqueline Ramos",
    initials: "JR",
    stars: 5,
    text: "Lugar aconchegante com uma vista maravilhosa pro rio e um belo pôr do sol.",
  },
  {
    name: "Anderlei Vilhena",
    initials: "AV",
    stars: 5,
    text: "O nascer e o pôr do sol. O que as duas têm em comum? São igualmente lindas. Amo esse lugar. ♥",
  },
  {
    name: "Marcos Lima",
    initials: "ML",
    stars: 5,
    text: "Um lugar muito bonito e agradável, localizada na beira do rio, uma vista perfeita para o rio.",
  },
  {
    name: "Aurora Lays",
    initials: "AL",
    stars: 5,
    text: "Muito ótimo, amei a experiência. Vivendo e conhecendo.",
  },
  {
    name: "Fabio Bitencourt",
    initials: "FB",
    stars: 5,
    text: "Lugar agradável, muito aconchegante, atendimento ótimo. Uma experiência que recomendo a todos.",
  },
  {
    name: "Cliente Google",
    initials: "CG",
    stars: 5,
    text: "Ambiente agradável, comida estava boa, água, refrigerante e suco bem gelados. Com um excelente pôr do sol.",
  },
];

const PAGES = [TESTIMONIALS.slice(0, 3), TESTIMONIALS.slice(3, 6)];

export function Testimonials() {
  const [page, setPage] = useState(0);

  const prev = () => setPage((p) => (p - 1 + PAGES.length) % PAGES.length);
  const next = () => setPage((p) => (p + 1) % PAGES.length);

  return (
    <>
      <section
        id="avaliações"
        className="relative overflow-hidden px-6 py-20 md:px-12 md:py-32 bg-dark"
      >
        {/* PATTERN */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url(${pattern})`,
            backgroundRepeat: "repeat",
            backgroundSize: "600px",
          }}
        />

        <div className="max-w-6xl mx-auto relative">
          {/* HEADER */}
          <div className="text-center mb-12 md:mb-20">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <EtiquetaLabel>Avaliações</EtiquetaLabel>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display font-normal text-white leading-none tracking-[.06em] text-[clamp(2.5rem,10vw,4rem)] md:text-[clamp(3rem,6vw,5.5rem)]"
            >
              O QUE DIZEM
              <br />
              <span className="text-accent">NOSSOS CLIENTES</span>
            </motion.h2>
          </div>

          {/* CARDS */}
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            >
              {PAGES[page].map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="flex flex-col gap-5 relative rounded p-8 bg-dark"
                  style={{
                    border:
                      "1px solid color-mix(in srgb, var(--color-brand-dark) 60%, transparent)",
                    borderTop: "3px solid var(--color-accent)",
                  }}
                >
                  {/* QUOTE ICON */}
                  <div className="absolute top-5 right-6 opacity-10">
                    <Quote size={36} className="text-white" />
                  </div>

                  {/* STARS */}
                  <div className="flex gap-1">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star
                        key={s}
                        size={13}
                        className="fill-accent text-accent"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  {/* TEXT */}
                  <p
                    className="font-body font-light italic flex-1 text-[.88rem] leading-[1.85]"
                    style={{ color: "rgba(245,243,238,.85)" }}
                  >
                    "{t.text}"
                  </p>

                  {/* AUTHOR */}
                  <div
                    className="flex items-center gap-4 pt-4"
                    style={{
                      borderTop:
                        "1px solid color-mix(in srgb, var(--color-brand-dark) 50%, transparent)",
                    }}
                  >
                    <div
                      className="font-display flex items-center justify-center rounded-full shrink-0 w-10 h-10 bg-brand-dark text-white text-[.9rem]"
                      style={{
                        border:
                          "2px solid color-mix(in srgb, var(--color-brand-mid) 60%, transparent)",
                      }}
                    >
                      {t.initials}
                    </div>

                    <div>
                      <strong className="font-condensed block font-bold tracking-wide text-white text-[.88rem]">
                        {t.name}
                      </strong>
                      <span
                        className="font-body text-[.75rem]"
                        style={{ color: "rgba(245,243,238,.35)" }}
                      >
                        Google Maps
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* NAV */}
          <div className="flex items-center justify-center gap-5">
            <button
              onClick={prev}
              className="flex items-center justify-center w-11 h-11 rounded border transition-all duration-200 text-brand-light hover:cursor-pointer"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--color-brand-dark) 80%, transparent)",
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {PAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`h-2 rounded transition-all duration-300 ${
                    i === page ? "w-6 bg-brand-light" : "w-2"
                  }`}
                  style={
                    i !== page
                      ? { background: "rgba(245,243,238,.25)" }
                      : undefined
                  }
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex items-center justify-center w-11 h-11 rounded border transition-all duration-200 text-brand-light hover:cursor-pointer"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--color-brand-dark) 80%, transparent)",
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
