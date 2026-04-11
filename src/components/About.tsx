import { EtiquetaLabel, Reveal } from "../App";
import { T } from "../lib/consts";
import food from "../assets/food.jpg";
import drinks from "../assets/drink.jpg";

/* ─── About ─────────────────────────────────────────── */
export function About() {
  return (
    <section
      id="sobre"
      className="mx-auto px-6 py-20 md:px-12 md:py-32"
      style={{ background: T.white }}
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
                  border: `1px solid ${T.gold}40`,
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
                  border: `2px solid ${T.offWhite}`,
                }}
              />

              <div
                className="absolute rounded bg-cover bg-center"
                style={{
                  bottom: 0,
                  right: 0,
                  width: "55%",
                  height: "50%",
                  border: `4px solid ${T.white}`,
                  backgroundImage: `url(${drinks})`,
                }}
              />
            </div>
          </Reveal>
        </div>

        {/* MOBILE / TABLET STACK */}
        <div className="md:hidden">
          <Reveal>
            <div className="flex flex-col gap-2">
              <div
                className="w-full h-[200px] sm:h-[280px] rounded-md bg-cover bg-center"
                style={{
                  backgroundImage: `url(${food})`,
                  boxShadow: "0 12px 40px rgba(0,0,0,.12)",
                }}
              />
              <div
                className="w-full h-[160px] sm:h-[200px] rounded-md bg-cover bg-center"
                style={{
                  backgroundImage: `url(${drinks})`,
                  boxShadow: "0 8px 30px rgba(0,0,0,.1)",
                }}
              />
            </div>
          </Reveal>
        </div>

        {/* TEXT */}
        <div>
          <Reveal>
            <EtiquetaLabel dark>Sobre Nós</EtiquetaLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="font-normal leading-none mb-6 text-[clamp(2.2rem,10vw,3.5rem)] md:text-[clamp(2.8rem,5vw,4.5rem)]"
              style={{
                fontFamily: T.display,
                color: T.gray700,
                letterSpacing: ".04em",
              }}
            >
              UM ESPAÇO
              <br />
              <span style={{ color: T.greenMid }}>COM ALMA</span>
              <br />
              AMAZÔNICA
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex items-center gap-4 mb-8">
              <div style={{ width: 40, height: 1, background: T.greenDark }} />
              <div
                className="rounded-full"
                style={{ width: 7, height: 7, background: T.gold }}
              />
              <div
                className="flex-1"
                style={{ height: 1, background: `${T.greenDark}30` }}
              />
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p
              className="font-light mb-16 text-[.95rem] leading-[1.9]"
              style={{
                fontFamily: T.body,
                color: T.gray500,
              }}
            >
              Localizado às margens do rio, a Maloca Bela Vista é um bar e
              espaço de eventos que combina a beleza natural da região amazônica
              com estrutura completa para a realização dos seus eventos mais
              especiais.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div
              className="flex items-center gap-4 rounded px-6 py-5"
              style={{
                background: T.offWhite,
                border: `1px solid ${T.greenDark}20`,
                borderLeft: `3px solid ${T.greenMid}`,
              }}
            >
              <div
                className="flex items-center justify-center rounded-full shrink-0 w-[42px] h-[42px]"
                style={{
                  background: T.greenDark,
                  fontFamily: T.display,
                  fontSize: "1rem",
                  color: T.white,
                }}
              >
                AP
              </div>

              <div>
                <strong
                  className="block font-bold uppercase"
                  style={{
                    fontFamily: T.condensed,
                    fontSize: ".9rem",
                    color: T.gray700,
                  }}
                >
                  Ana Paes
                </strong>

                <span
                  className="text-xs"
                  style={{
                    fontFamily: T.body,
                    color: T.greenMid,
                  }}
                >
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
