import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { T } from "../lib/consts";
import { useState } from "react";
import { DividerEdge, EtiquetaLabel, Reveal } from "../App";
import { motion, AnimatePresence } from "motion/react";
import pattern from "../assets/pattern.png";
import type { Testimonial } from "../types/types";

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Carla Mendonça",
    initials: "CM",
    stars: 5,
    text: "Que lugar incrível! Fiz meu aniversário de 30 anos na Maloca e foi perfeito. A vista para o rio ao pôr do sol é de tirar o fôlego, a comida estava deliciosa e a equipe foi atenciosa do início ao fim. Recomendo demais!",
  },
  {
    name: "Rafael Souza",
    initials: "RS",
    stars: 5,
    text: "Realizamos nossa confraternização de fim de ano aqui e superou todas as expectativas. Ambiente acolhedor, estrutura impecável e o atendimento da Ana e da equipe foi excepcional. Com certeza voltaremos!",
  },
  {
    name: "Fernanda Costa",
    initials: "FC",
    stars: 5,
    text: "Descobri a Maloca por indicação de uma amiga e me apaixonei. Os drinks são autorais e deliciosos, a música ambiente é ótima e a sensação de estar à beira do rio enquanto relaxa não tem preço. Lugar único em Abaetetuba.",
  },
  {
    name: "Jorge Tavares",
    initials: "JT",
    stars: 5,
    text: "Contratei o espaço para uma festa privada e tudo foi impecável. Decoração personalizada, cardápio especial e muito capricho nos detalhes. A Maloca Bela Vista é sem dúvida o melhor espaço de eventos da região.",
  },
];

/* ─── Testimonials ──────────────────────────────────── */
export function Testimonials() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  // always render 3 (CSS will stack on mobile)
  const cards = [
    TESTIMONIALS[active % total],
    TESTIMONIALS[(active + 1) % total],
    TESTIMONIALS[(active + 2) % total],
  ];

  return (
    <>
      <DividerEdge topColor={T.black} botColor={T.dark} />

      <section
        id="depoimentos"
        className="relative overflow-hidden px-6 py-20 md:px-12 md:py-32"
        style={{ background: T.dark }}
      >
        {/* pattern */}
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
            <Reveal>
              <EtiquetaLabel>Depoimentos</EtiquetaLabel>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                className="font-normal leading-none tracking-wider text-[clamp(2.5rem,10vw,4rem)] md:text-[clamp(3rem,6vw,5.5rem)]"
                style={{
                  fontFamily: T.display,
                  color: T.white,
                  letterSpacing: ".06em",
                }}
              >
                O QUE DIZEM
                <br />
                <span style={{ color: T.greenLight }}>NOSSOS CLIENTES</span>
              </h2>
            </Reveal>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <AnimatePresence mode="wait">
              {cards.map((t, i) => (
                <motion.div
                  key={`${t.name}-${active}-${i}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="flex flex-col gap-5 relative rounded p-8"
                  style={{
                    background: T.darkMid,
                    border: `1px solid ${T.greenDark}60`,
                    borderTop: `3px solid ${T.greenMid}`,
                  }}
                >
                  <div className="absolute top-5 right-6 opacity-10">
                    <Quote size={36} color={T.white} />
                  </div>

                  <div className="flex gap-1">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star
                        key={s}
                        size={13}
                        fill={T.gold}
                        color={T.gold}
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <p
                    className="font-light italic flex-1"
                    style={{
                      fontFamily: T.body,
                      fontSize: ".88rem",
                      color: `${T.white}85`,
                      lineHeight: 1.85,
                    }}
                  >
                    "{t.text}"
                  </p>

                  <div
                    className="flex items-center gap-4 pt-4"
                    style={{ borderTop: `1px solid ${T.greenDark}50` }}
                  >
                    <div
                      className="flex items-center justify-center rounded-full shrink-0 w-10 h-10"
                      style={{
                        background: T.greenDark,
                        border: `2px solid ${T.greenMid}60`,
                        fontFamily: T.display,
                        fontSize: ".9rem",
                        color: T.white,
                      }}
                    >
                      {t.initials}
                    </div>

                    <strong
                      className="block font-bold tracking-wide"
                      style={{
                        fontFamily: T.condensed,
                        fontSize: ".88rem",
                        color: T.white,
                      }}
                    >
                      {t.name}
                    </strong>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* NAV */}
          <div className="flex items-center justify-center gap-5">
            <button
              onClick={prev}
              className="flex items-center justify-center w-11 h-11 rounded border transition-all duration-200 hover:bg-opacity-100"
              style={{
                borderColor: `${T.greenDark}80`,
                color: T.greenLight,
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded transition-all duration-300 ${
                    i === active ? "w-6" : "w-2"
                  }`}
                  style={{
                    background: i === active ? T.greenLight : `${T.white}25`,
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex items-center justify-center w-11 h-11 rounded border transition-all duration-200"
              style={{
                borderColor: `${T.greenDark}80`,
                color: T.greenLight,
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
