import { DividerEdge, EtiquetaLabel } from "../App";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import food from "../assets/food_2.png";
import food_2 from "../assets/food_3.jpg";
import { motion } from "motion/react";

const DELIVERY_URL = "https://pigz.com.br/mirantegastropub";

export function DeliveryCTA() {
  return (
    <>
      <DividerEdge
        topColor="var(--color-black)"
        botColor="var(--color-white)"
      />

      <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* IMAGES */}
            {/* DESKTOP collage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="hidden md:block relative h-[480px]"
            >
              <img
                src={food}
                alt="Prato do Mirante Gastropub"
                loading="lazy"
                className="absolute top-0 left-0 w-[72%] h-[75%] object-cover rounded-lg border-2 border-[var(--color-off-white)]"
              />
              <img
                src={food_2}
                alt="Outro prato do Mirante Gastropub"
                loading="lazy"
                className="absolute bottom-0 right-0 w-[55%] h-[50%] object-cover rounded-lg border-4 border-white"
              />
            </motion.div>

            {/* MOBILE stacked images */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="md:hidden mb-2"
            >
              <div className="relative w-full h-[220px] sm:h-[270px] rounded-sm overflow-hidden">
                <img
                  src={food}
                  alt="Prato do Mirante Gastropub"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
              </div>
              <div
                className="relative w-4/5 mx-auto -mt-10 rounded-sm overflow-hidden border-[3px] border-white"
                style={{ boxShadow: "0 8px 24px rgba(0,0,0,.15)" }}
              >
                <img
                  src={food_2}
                  alt="Outro prato do Mirante Gastropub"
                  loading="lazy"
                  className="w-full h-[160px] sm:h-[180px] object-cover"
                />
              </div>
            </motion.div>

            {/* TEXT */}
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="flex justify-center md:justify-start"
              >
                <EtiquetaLabel dark>PEÇA AGORA</EtiquetaLabel>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.06 }}
                className="font-display font-normal text-gray-700 leading-none tracking-[.05em] mb-6 text-center lg:text-left
                           text-[clamp(2.6rem,10vw,3.8rem)] lg:text-[clamp(3rem,4.5vw,5rem)]"
              >
                SABOR DO
                <br />
                <span className="text-brand-mid">MIRANTE</span>
                <br />
                EM CASA
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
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
                transition={{ duration: 0.6, delay: 0.14 }}
                className="font-body font-light text-gray-500 text-[.95rem] leading-[1.9] mb-10 text-center lg:text-left"
              >
                Não conseguiu vir até nós? Sem problema. Agora você pode pedir
                os nossos pratos e bebidas sem sair de casa, direto pelo nosso
                cardápio digital.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="flex justify-center lg:justify-start"
              >
                <motion.a
                  href={DELIVERY_URL}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-sm font-condensed font-semibold uppercase tracking-[.16em] text-[.85rem] text-black no-underline"
                  style={{ background: "var(--color-accent)" }}
                >
                  <ShoppingBag size={16} strokeWidth={2} />
                  Pedir delivery
                  <ArrowUpRight size={15} strokeWidth={2} />
                </motion.a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-5 font-body font-light text-gray-400 text-[.78rem] text-center lg:text-left"
              >
                Entrega via{" "}
                <a
                  href={DELIVERY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-brand-mid duration-300 text-gray-500"
                >
                  Pigz
                </a>{" "}
                · Abaetetuba, Pará
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      <DividerEdge topColor="var(--color-white)" botColor="var(--color-dark)" />
    </>
  );
}
