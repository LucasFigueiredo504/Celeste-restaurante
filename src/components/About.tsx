import { EtiquetaLabel, Reveal } from "../App";
import food from "../assets/food.jpg";
import drinks from "../assets/drink.jpg";

export function About() {
  return (
    <section
      id="sobre"
      className="mx-auto px-6 py-20 md:px-12 md:py-32 bg-white"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* DESKTOP IMAGE COLLAGE */}
        <div className="hidden md:block">
          <Reveal>
            <div className="relative h-[520px]">
              <div
                className="absolute rounded-full"
                style={{
                  top: -16,
                  left: -16,
                  width: 110,
                  height: 110,
                  border: "1px solid rgba(200,130,26,.25)",
                }}
              />
              <div
                className="absolute rounded bg-cover bg-center"
                style={{
                  top: 0,
                  left: 0,
                  width: "72%",
                  height: "75%",
                  backgroundImage: `url(${food})`,
                  border: "2px solid var(--color-off-white)",
                }}
              />
              <div
                className="absolute rounded bg-cover bg-center"
                style={{
                  bottom: 0,
                  right: 0,
                  width: "55%",
                  height: "50%",
                  border: "4px solid var(--color-white)",
                  backgroundImage: `url(${drinks})`,
                }}
              />
            </div>
          </Reveal>
        </div>

        {/* TEXT */}
        <div>
          <Reveal>
            <div className="flex justify-center md:justify-start">
              <EtiquetaLabel dark>Sobre Nós</EtiquetaLabel>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-gray-700 leading-none mb-6 tracking-[.04em] text-center md:text-left text-[clamp(2.2rem,10vw,3.5rem)] md:text-[clamp(2.8rem,5vw,4.5rem)]">
              UM ESPAÇO
              <br />
              <span className="text-green-mid">COM ALMA</span>
              <br />
              AMAZÔNICA
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-green-dark" style={{ width: 40, height: 1 }} />
              <div
                className="rounded-full bg-gold"
                style={{ width: 7, height: 7 }}
              />
              <div
                className="flex-1"
                style={{
                  height: 1,
                  background:
                    "color-mix(in srgb, var(--color-green-dark) 30%, transparent)",
                }}
              />
            </div>
          </Reveal>

          {/* MOBILE IMAGE — between divider and paragraph */}
          <div className="md:hidden mb-8">
            <Reveal delay={0.14}>
              <div className="relative w-full h-[220px] sm:h-[270px] rounded-md overflow-hidden">
                <img src={food} alt="" className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,.18))",
                  }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div
                className="relative w-4/5 mx-auto -mt-10 rounded-md overflow-hidden shadow-xl"
                style={{ border: "3px solid var(--color-white)" }}
              >
                <img
                  src={drinks}
                  alt=""
                  className="w-full h-[180px] sm:h-[160px] object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <p className="font-body font-light text-gray-500 mb-10 text-[.95rem] leading-[1.9] text-center md:text-left">
              Localizado às margens do rio, a Maloca Bela Vista é um bar e
              espaço de eventos que combina a beleza natural da região amazônica
              com estrutura completa para a realização dos seus eventos mais
              especiais.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div
              className="flex items-center gap-4 rounded px-6 py-5 bg-off-white"
              style={{
                border:
                  "1px solid color-mix(in srgb, var(--color-green-dark) 20%, transparent)",
                borderLeft: "3px solid var(--color-green-mid)",
              }}
            >
              <div className="font-display flex items-center justify-center rounded-full shrink-0 w-[42px] h-[42px] bg-green-dark text-white text-[1rem]">
                AP
              </div>
              <div>
                <strong className="font-condensed block font-bold uppercase text-gray-700 text-[.9rem]">
                  Ana Paes
                </strong>
                <span className="font-body text-xs text-green-mid">
                  Gerência · Maloca Bela Vista
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
