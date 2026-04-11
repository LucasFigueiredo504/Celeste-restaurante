import { DividerEdge, EtiquetaLabel, Reveal } from "../App";
import { T } from "../lib/consts";
import local_1 from "../assets/local_1.jpg";
import local_2 from "../assets/local_2.webp";
import local_3 from "../assets/local_3.jpg";
import local_4 from "../assets/local_4.jpg";
import food from "../assets/food.jpg";
import { motion } from "motion/react";

/* ─── Gallery ───────────────────────────────────────── */
const GALLERY = [
  { src: local_1 },
  { src: local_2 },
  { src: local_3 },
  { src: local_4 },
  { src: food },
];

/* Cell */
function GalleryCell({ src }: { src: string }) {
  return (
    <motion.div
      whileHover={{ opacity: 0.88 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden w-full h-full"
    >
      <motion.img
        src={src}
        alt=""
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full object-cover block"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${T.greenDark}35, transparent)`,
        }}
      />
    </motion.div>
  );
}

export function Gallery() {
  return (
    <>
      <DividerEdge topColor={T.white} botColor={T.black} />

      <section id="galeria" style={{ background: T.black }}>
        {/* HEADER */}
        <div className="text-center px-6 pt-16 pb-8 md:px-12 md:pt-24 md:pb-16">
          <Reveal>
            <EtiquetaLabel>Galeria</EtiquetaLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="font-normal leading-none tracking-wider text-[clamp(2.5rem,10vw,4rem)] md:text-[clamp(2.8rem,6vw,5.5rem)]"
              style={{
                fontFamily: T.display,
                color: T.white,
                letterSpacing: ".06em",
              }}
            >
              NOSSO <span style={{ color: T.greenLight }}>ESPAÇO</span>
            </h2>
          </Reveal>
        </div>

        {/* ── MOBILE ── */}
        <div className="flex flex-col gap-1 md:hidden">
          {GALLERY.map((g, i) => (
            <div key={i} className="aspect-[16/9]">
              <GalleryCell src={g.src} />
            </div>
          ))}
        </div>

        {/* ── TABLET ── */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-1">
          {GALLERY.map((g, i) => (
            <div
              key={i}
              className={`overflow-hidden ${
                i === 0 ? "col-span-2 aspect-[21/9]" : "aspect-[4/3]"
              }`}
            >
              <GalleryCell src={g.src} />
            </div>
          ))}
        </div>

        {/* ── DESKTOP ── */}
        <div className="hidden lg:grid grid-cols-2 gap-1">
          {/* LEFT HERO */}
          <div className="row-span-2 h-[600px]">
            <GalleryCell src={GALLERY[0].src} />
          </div>

          {/* RIGHT GRID */}
          <div className="grid grid-cols-2 grid-rows-2 gap-1 h-[600px]">
            {GALLERY.slice(1).map((g, i) => (
              <GalleryCell key={i} src={g.src} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
