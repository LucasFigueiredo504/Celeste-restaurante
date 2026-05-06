import { motion } from "motion/react";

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
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-dark)",
                fontWeight: 300,
                lineHeight: 1.1,
                fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
                letterSpacing: "-0.01em",
              }}
              className="mb-8"
            >
              Uma cozinha{" "}
              <em
                style={{ color: "var(--color-brand-mid)", fontStyle: "italic" }}
              >
                nascida
              </em>
              <br />
              do Pará
            </motion.h2>

            <motion.p
              {...rise(0.22)}
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-dark)",
                fontWeight: 400,
                fontSize: "0.95rem",
                lineHeight: 2,
              }}
              className="mb-5 max-w-md"
            >
              Fundado em 2018, o Celeste nasceu da crença de que comer bem é um
              ato de cultura. Reunimos chefs, produtores e artistas em torno de
              uma única ideia: que a gastronomia amazônica merece um espaço à
              altura de sua riqueza.
            </motion.p>

            <motion.p
              {...rise(0.3)}
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-gray-700)",
                fontWeight: 300,
                fontSize: "0.875rem",
                lineHeight: 2,
              }}
              className="max-w-sm"
            >
              Nosso espaço foi desenhado para que o tempo desacelere — do
              primeiro drinque à última sobremesa.
            </motion.p>
          </div>

          {/* Right */}
          <div className="relative flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.1,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                borderRadius: "2rem",
                overflow: "hidden",
                aspectRatio: "3/2",
              }}
            >
              <img
                src="https://picsum.photos/seed/celeste-ab1/720/480"
                alt="Ambiente Celeste"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  aspectRatio: "1/1",
                }}
              >
                <img
                  src="https://picsum.photos/seed/celeste-ab2/360/360"
                  alt="Prato do Celeste"
                  className="w-full h-full object-cover"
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
                className="flex flex-col justify-center px-6 py-5"
                style={{
                  borderRadius: "1.5rem",
                  background: "white",
                  border: "1px solid #e4e4e7",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.05rem",
                    fontWeight: 400,
                    fontStyle: "italic",
                    color: "var(--color-dark)",
                    lineHeight: 1.5,
                    marginBottom: 12,
                  }}
                >
                  "Do campo à mesa, com intenção."
                </p>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.6rem",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "var(--color-gray-700)",
                    fontWeight: 400,
                  }}
                >
                  Chef Celeste
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
