import { motion } from "motion/react";
import { CalendarDays } from "lucide-react";
import l_1 from "../assets/l_1.jpg";
import l_2 from "../assets/l_2.jpg";
import l_3 from "../assets/l_3.jpg";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" } as const,
  transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function About() {
  return (
    <section
      id="sobre"
      className="py-32 md:py-44 overflow-hidden bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left */}
          <div>
            <motion.h2
              {...rise(0.1)}
              className="mb-8 font-light leading-[1.1] tracking-[-0.01em]"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-dark)",
                fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
              }}
            >
              Uma cozinha{" "}
              <em
                className="italic"
                style={{ color: "var(--color-brand-mid)" }}
              >
                nascida
              </em>
              <br />
              do Pará
            </motion.h2>

            <motion.p
              {...rise(0.22)}
              className="mb-5 max-w-md text-[1rem] leading-[2] font-normal"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-dark)",
              }}
            >
              Fundado em 2018, o Celeste nasceu da crença de que comer bem é um
              ato de cultura. Reunimos chefs, produtores e artistas em torno de
              uma única ideia: que a gastronomia amazônica merece um espaço à
              altura de sua riqueza.
            </motion.p>

            <motion.p
              {...rise(0.3)}
              className="max-w-sm text-[0.95rem] leading-[2] font-light"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-gray-500)",
              }}
            >
              Nosso espaço foi desenhado para que o tempo desacelere, do
              primeiro drinque à última sobremesa.
            </motion.p>

            <motion.a
              {...rise(0.4)}
              href="https://wa.me/55SEUNUMERO?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20no%20Celeste."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 px-8 py-4 rounded-full text-[0.9rem] tracking-wide uppercase font-medium transition-opacity duration-300 hover:opacity-80"
              style={{
                fontFamily: "var(--font-body)",
                background: "var(--color-brand-mid)",
                color: "var(--color-light)",
                letterSpacing: "0.08em",
              }}
            >
              <CalendarDays size={17} strokeWidth={1.8} />
              Faça sua reserva
            </motion.a>
          </div>

          {/* Right — asymmetric: wide top, two unequal bottoms */}
          <div className="flex flex-col gap-3">
            {/* l_1 — wide landscape on top */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.1,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-[2rem] overflow-hidden group w-full"
              style={{ height: "260px" }}
            >
              <img
                src={l_1}
                alt="Ambiente Celeste"
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
              />
            </motion.div>

            {/* Bottom row: l_2 narrow + l_3 wide */}
            <div className="grid grid-cols-[2fr_3fr] gap-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[1.5rem] overflow-hidden group"
                style={{ height: "300px" }}
              >
                <img
                  src={l_3}
                  alt="Prato do Celeste"
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.38,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[1.5rem] overflow-hidden group"
                style={{ height: "300px" }}
              >
                <img
                  src={l_2}
                  alt="Celeste"
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
