import { motion } from "motion/react";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" } as const,
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const REVIEWS = [
  {
    initials: "CM",
    name: "Carla Mendonça",
    stars: 5,
    quote:
      "Uma experiência que vai além da comida. O pato no tucupi me fez chorar de saudade da minha avó, e eu nem sou do Pará. É isso que a gastronomia amazônica faz com a gente.",
    featured: true,
  },
  {
    initials: "RF",
    name: "Rafael Figueiredo",
    stars: 5,
    quote:
      "Cada prato conta uma história. O tucupi do tacacá tinha uma profundidade de sabor que nunca encontrei em outro lugar. Voltei três vezes na mesma semana.",
    featured: false,
  },
  {
    initials: "JN",
    name: "Júlia Nunes",
    stars: 4,
    quote:
      "Ambiente impecável, atendimento caloroso e carta de drinks que me surpreendeu. O Mojito de Cupuaçu é absolutamente genial. Recomendo de olhos fechados.",
    featured: false,
  },
];

export function Testimonials() {
  return (
    <section
      id="avaliações"
      className="py-28 md:py-40 overflow-hidden bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        {/* Top row: heading + scores */}
        <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <motion.h2
              {...rise(0.12)}
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-dark)",
                fontWeight: 300,
                lineHeight: 1.1,
                fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
                letterSpacing: "-0.01em",
              }}
            >
              O que dizem os{" "}
              <em
                style={{ fontStyle: "italic", color: "var(--color-brand-mid)" }}
              >
                nossos convidados
              </em>
            </motion.h2>
          </div>
        </div>

        {/* Review cards grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              {...rise(0.1 + i * 0.1)}
              className="flex flex-col gap-5 p-7"
              style={{
                borderRadius: "1.5rem",
                background: r.featured ? "var(--color-dark)" : "#f4f1eb",
              }}
            >
              {/* Stars */}
              <p
                style={{
                  color: r.featured ? "#c9a96e" : "var(--color-brand-mid)",
                  fontSize: "0.75rem",
                  letterSpacing: 3,
                }}
              >
                {"★".repeat(r.stars)}
                {"☆".repeat(5 - r.stars)}
              </p>

              {/* Quote */}
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.88rem",
                  fontStyle: "italic",
                  lineHeight: 1.8,
                  color: r.featured ? "#e0d9c4" : "var(--color-dark)",
                  flex: 1,
                }}
              >
                "{r.quote}"
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-4"
                style={{
                  borderTop: `1px solid ${
                    r.featured ? "rgba(255,255,255,0.08)" : "rgba(13,51,71,0.1)"
                  }`,
                }}
              >
                {/* Avatar */}
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: r.featured
                      ? "rgba(201,169,110,0.2)"
                      : "var(--color-brand-mid)",
                    fontFamily: "var(--font-condensed)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: r.featured ? "#c9a96e" : "white",
                  }}
                >
                  {r.initials}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: "var(--font-condensed)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: r.featured ? "#e0d9c4" : "var(--color-dark)",
                    }}
                  >
                    {r.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
