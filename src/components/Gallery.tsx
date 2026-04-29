import { DividerEdge, EtiquetaLabel } from "../App";
import local_1 from "../assets/local_1.jpg";
import local_2 from "../assets/local_2.webp";
import local_3 from "../assets/local_4.webp";
import local_4 from "../assets/local_4.webp";
import food from "../assets/food.jpg";
import { Waves, PartyPopper, Beef, PartyPopperIcon } from "lucide-react";
import { motion } from "motion/react";

const GALLERY = [
  { src: local_1 },
  { src: local_2 },
  { src: local_3 },
  { src: local_4 },
  { src: food },
];

const DESTAQUES = [
  {
    icon: <Waves size={15} strokeWidth={1.5} />,
    text: "Vista privilegiada para o rio",
  },
  {
    icon: <PartyPopperIcon size={15} strokeWidth={1.5} />,
    text: "Happy hour",
  },
  {
    icon: <Beef size={15} strokeWidth={1.5} />,
    text: "Self-service",
  },
  {
    icon: <PartyPopper size={15} strokeWidth={1.5} />,
    text: "Estrutura completa para eventos",
  },
];

function GalleryCell({ src }: { src: string }) {
  return (
    <motion.div
      whileHover={{ opacity: 0.9 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden w-full h-full"
    >
      <motion.img
        src={src}
        alt=""
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full object-cover block"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--color-brand-dark) 30%, transparent), transparent 60%)",
        }}
      />
    </motion.div>
  );
}

export function Gallery() {
  return (
    <>
      <DividerEdge
        topColor="var(--color-white)"
        botColor="var(--color-black)"
      />

      <section id="galeria" className="bg-black px-6 py-20 md:px-12 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-start">
            {/* ── LEFT: text ── */}
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="flex justify-center lg:justify-start"
              >
                <EtiquetaLabel>Galeria</EtiquetaLabel>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-display font-normal text-white leading-none tracking-[.06em] mb-6
                           text-[clamp(2.8rem,10vw,4rem)] lg:text-[clamp(3rem,5vw,5rem)]
                           text-center lg:text-left"
              >
                NOSSO
                <br />
                <span className="text-accent">ESPAÇO</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.13 }}
                className="flex items-center gap-4 mb-8"
              >
                <div
                  className="bg-brand-dark"
                  style={{ width: 40, height: 1 }}
                />
                <div
                  className="rounded-full bg-accent"
                  style={{ width: 7, height: 7 }}
                />
                <div
                  className="flex-1"
                  style={{
                    height: 1,
                    background:
                      "color-mix(in srgb, var(--color-brand-dark) 30%, transparent)",
                  }}
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="font-body font-light text-gray-300 text-[.95rem] leading-[1.9] mb-8 text-center lg:text-left"
              >
                Aniversários, confraternizações, reuniões empresariais ou
                simplesmente um fim de tarde com os amigos. Aqui, cada momento
                se torna uma experiência única.
              </motion.p>

              {/* destaques */}
              <div className="flex flex-col gap-3">
                {DESTAQUES.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: 0.28 + i * 0.08 }}
                    className="flex items-start gap-4 px-5 py-4 rounded-sm"
                    style={{
                      background:
                        "color-mix(in srgb, var(--color-dark) 12%, transparent)",
                      border:
                        "1px solid color-mix(in srgb, var(--color-brand-dark) 40%, transparent)",
                      borderLeft: "3px solid var(--color-accent)",
                    }}
                  >
                    <div className="text-accent mt-[2px] shrink-0">
                      {d.icon}
                    </div>
                    <p className="font-body font-light text-gray-300 text-[.85rem] leading-[1.7]">
                      {d.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: 1 hero + 2 medium ── */}
            <div className="flex flex-col gap-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="w-full aspect-[3/2] overflow-hidden rounded-sm"
              >
                <GalleryCell src={GALLERY[0].src} />
              </motion.div>

              <div className="grid grid-cols-2 gap-2">
                {GALLERY.slice(1, 3).map((g, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: 0.18 + i * 0.08 }}
                    className="aspect-[4/3] overflow-hidden rounded-sm"
                  >
                    <GalleryCell src={g.src} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
