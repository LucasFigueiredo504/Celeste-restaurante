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
    <div
      className="relative overflow-hidden flex-shrink-0"
      style={{
        width: "280px",
        height: "380px",
        borderRadius: "1.25rem",
        marginRight: "12px",
      }}
    >
      <img
        src={plate.img}
        alt={plate.name}
        className="w-full h-full object-cover"
        style={{ transition: "transform 0.6s ease" }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLImageElement).style.transform =
            "scale(1.04)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")
        }
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(13,26,34,0.7) 0%, transparent 55%)",
        }}
      />
      <p
        className="absolute bottom-0 left-0 right-0 p-5"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "0.82rem",
          fontStyle: "italic",
          color: "rgba(237,232,213,0.92)",
          letterSpacing: "0.02em",
          lineHeight: 1.3,
        }}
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
      className="overflow-hidden"
      style={{
        background: "var(--color-brand-dark)",
        paddingBottom: "7rem",
        position: "relative",
      }}
    >
      <img
        src={dunSVG}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          top: "-20rem",
          right: "-20rem",
          width: "700px",
          opacity: 1,
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-6xl mx-auto px-6 md:px-16"
        style={{ paddingTop: "7rem", paddingBottom: "3.5rem" }}
      >
        <motion.h2
          {...rise(0.12)}
          style={{
            fontFamily: "var(--font-display)",
            color: "white",
            fontWeight: 300,
            lineHeight: 1.1,
            fontSize: "clamp(2.4rem, 4vw, 3.6rem)",
            letterSpacing: "-0.01em",
          }}
        >
          Feito aqui, do{" "}
          <em style={{ fontStyle: "italic", color: "var(--color-accent-lt)" }}>
            começo ao fim
          </em>
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{ position: "relative" }}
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
