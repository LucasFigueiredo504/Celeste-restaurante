import { motion } from "motion/react";
import MarqueeLib from "react-fast-marquee";

import food_1 from "../assets/foods/f_1.jpg";
import food_2 from "../assets/foods/f_2.jpg";
import food_3 from "../assets/foods/f_3.jpg";
import food_4 from "../assets/foods/f_4.jpg";
import food_5 from "../assets/foods/f_5.jpg";
import food_6 from "../assets/foods/f_6.jpg";
import food_7 from "../assets/foods/f_7.jpg";
import food_8 from "../assets/foods/f_8.jpg";
import food_9 from "../assets/foods/f_9.jpg";
import dunSVG from "../assets/sun.svg";

const Marquee = (MarqueeLib as any).default ?? MarqueeLib;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" } as const,
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const PLATES = [
  { img: food_1, name: "Tacacá do Celeste" },
  { img: food_2, name: "Moqueca de Filhote" },
  { img: food_3, name: "Pato no Tucupi" },
  { img: food_4, name: "Pudim de Cupuaçu" },
  { img: food_5, name: "Caldeirada de Peixe" },
  { img: food_6, name: "Vatapá Paraense" },
  { img: food_7, name: "Açaí do Celeste" },
  { img: food_8, name: "Pirarucu Grelhado" },
  { img: food_9, name: "Especial da Casa" },
];

function PlateCard({ plate }: { plate: (typeof PLATES)[number] }) {
  return (
    <div className="relative overflow-hidden flex-shrink-0 w-[280px] h-[380px] rounded-[1.25rem] mr-3 group">
      <img
        src={plate.img}
        alt={plate.name}
        className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,26,34,0.7)] to-transparent" />
      <p
        className="absolute bottom-0 left-0 right-0 p-5 italic text-[0.82rem] leading-snug tracking-wide text-[rgba(237,232,213,0.92)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {plate.name}
      </p>
    </div>
  );
}

export function Gallery() {
  return (
    <section
      id="galeria"
      className="overflow-hidden relative pb-28"
      style={{ background: "var(--color-brand-dark)" }}
    >
      <img
        src={dunSVG}
        alt=""
        aria-hidden
        className="absolute -top-80 -right-80 w-[700px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-16 pt-28 pb-14">
        <motion.h2
          {...rise(0.12)}
          className="font-light leading-[1.1] tracking-[-0.01em] text-white"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 4vw, 3.6rem)",
          }}
        >
          Feito aqui, do{" "}
          <em className="italic" style={{ color: "var(--color-accent-lt)" }}>
            começo ao fim
          </em>
        </motion.h2>

        <motion.p
          {...rise(0.22)}
          className="mt-3 font-light uppercase text-[var(--color-gray-300)]"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(0.75rem, 1.2vw, 0.9rem)",
            letterSpacing: "0.18em",
          }}
        >
          Pratos únicos e autorais
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        <Marquee speed={40} gradient={false}>
          {PLATES.map((plate, i) => (
            <PlateCard key={i} plate={plate} />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
