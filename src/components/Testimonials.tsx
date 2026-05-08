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
        {/* Heading */}
        <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
          <motion.h2
            {...rise(0.12)}
            className="font-light leading-[1.1] tracking-[-0.01em]"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-dark)",
              fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
            }}
          >
            O que dizem os{" "}
            <em className="italic" style={{ color: "var(--color-brand-mid)" }}>
              nossos convidados
            </em>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              {...rise(0.1 + i * 0.1)}
              className="flex flex-col gap-5 p-7 rounded-[1.5rem] border border-zinc-300"
              style={{
                background: r.featured
                  ? "var(--color-gray-500)"
                  : "var(--color-off-white)",
              }}
            >
              {/* Stars */}
              <p
                className="text-[0.75rem] tracking-[3px]"
                style={{
                  color: r.featured ? "#fff" : "var(--color-brand-mid)",
                }}
              >
                {"★".repeat(r.stars)}
                {"☆".repeat(5 - r.stars)}
              </p>

              {/* Quote */}
              <p
                className="italic text-[0.88rem] leading-[1.8] flex-1"
                style={{
                  fontFamily: "var(--font-display)",
                  color: r.featured ? "#fff" : "var(--color-dark)",
                }}
              >
                "{r.quote}"
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-4 border-t"
                style={{
                  borderColor: r.featured
                    ? "rgb(255, 224, 208)"
                    : "rgba(42,21,0,0.15)",
                }}
              >
                <div
                  className="flex items-center justify-center flex-shrink-0 w-[38px] h-[38px] rounded-full text-[0.72rem] font-semibold"
                  style={{
                    fontFamily: "var(--font-condensed)",
                    background: "var(--color-brand-mid)",
                    color: "var(--color-off-white)",
                  }}
                >
                  {r.initials}
                </div>

                <p
                  className="text-[0.78rem] font-semibold tracking-[0.08em] min-w-0 flex-1"
                  style={{
                    fontFamily: "var(--font-condensed)",
                    color: r.featured
                      ? "var(--color-off-white)"
                      : "var(--color-dark)",
                  }}
                >
                  {r.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
