import { EtiquetaLabel } from "../App";
import food from "../assets/food.jpg";
import drinks from "../assets/drink.jpg";
import { motion } from "motion/react";

export function About() {
  return (
    <section
      id="sobre"
      className="mx-auto px-6 py-20 md:px-12 md:py-32 bg-zinc-100"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* DESKTOP IMAGE COLLAGE */}
        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative h-[520px]"
          >
            <img
              src={food}
              className="absolute top-0 left-0 w-[72%] h-[75%] object-cover rounded-lg border-2 border-[var(--color-off-white)]"
            />

            <img
              src={drinks}
              className="absolute bottom-0 right-0 w-[55%] h-[50%] object-cover rounded-lg border-4 border-[var(--color-white)]"
            />
          </motion.div>
        </div>

        {/* TEXT */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="flex justify-center md:justify-start"
          >
            <EtiquetaLabel dark>Sobre Nós</EtiquetaLabel>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-normal text-gray-700 leading-none mb-6 tracking-[.04em] text-center md:text-left text-[clamp(2.2rem,10vw,3.5rem)] md:text-[clamp(2.8rem,5vw,4.5rem)]"
          >
            UM ESPAÇO
            <br />
            <span className="text-brand-mid">COM ALMA</span>
            <br />
            AMAZÔNICA
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="bg-brand-dark w-[40px] h-[1px]" />
            <div className="rounded-full bg-accent w-[7px] h-[7px]" />
            <div className="flex-1 h-[1px] bg-[color-mix(in_srgb,var(--color-brand-dark)_30%,transparent)]" />
          </motion.div>

          {/* MOBILE IMAGES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="md:hidden mb-8"
          >
            <div className="relative w-full h-[220px] sm:h-[270px] rounded-md overflow-hidden">
              <img src={food} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
            </div>

            <div className="relative w-4/5 mx-auto -mt-10 rounded-md overflow-hidden shadow-xl border-[3px] border-[var(--color-white)]">
              <img
                src={drinks}
                className="w-full h-[180px] sm:h-[160px] object-cover"
              />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-body font-light text-gray-500 mb-10 text-[.95rem] leading-[1.9] text-center md:text-left"
          >
            Localizado às margens do rio, Mirante Gastropub é um restaurante e
            espaço de eventos que combina a beleza natural da região amazônica
            com estrutura completa para a realização dos seus eventos mais
            especiais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 rounded px-6 py-5 bg-off-white border border-[color-mix(in_srgb,var(--color-brand-dark)_20%,transparent)] border-l-[3px] border-l-[var(--color-accent)]"
          >
            <div className="font-display flex items-center justify-center rounded-full w-[42px] h-[42px] bg-dark text-white">
              RM
            </div>

            <div>
              <strong className="block uppercase text-gray-700 text-[.9rem]">
                Rodrigo Moura
              </strong>
              <span className="text-xs text-brand-mid">
                Gerência · Mirante Gastropub
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
