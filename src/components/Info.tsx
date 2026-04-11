import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { InfoItem } from "../types/types";
import { EtiquetaLabel, Reveal } from "../App";
import { T } from "../lib/consts";

/* ─── Info ──────────────────────────────────────────── */
const INFO_ITEMS: InfoItem[] = [
  {
    icon: <Clock size={16} strokeWidth={1.5} />,
    label: "Horário de Funcionamento",
    detail: "Quinta a Domingo: 16h às 00h\nSegunda a Quarta: Fechado",
  },
  {
    icon: <Phone size={16} strokeWidth={1.5} />,
    label: "WhatsApp — Ana Paes",
    detail: "(91) 9 9999-9999\nReservas e Informações",
  },
  {
    icon: <Mail size={16} strokeWidth={1.5} />,
    label: "E-mail",
    detail: "malocabelavista@email.com.br",
  },
  {
    icon: <MapPin size={16} strokeWidth={1.5} />,
    label: "Localização",
    detail:
      "Abaetetuba, Pará — Brasil\nR.Nomindo de Carvalho, 16802 , Algodoal, Anexo ao Porto Bela Vista",
  },
];

export function Info() {
  return (
    <section
      id="contato"
      className="px-6 py-20 md:px-12 md:py-32"
      style={{ background: T.white }}
    >
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <Reveal>
            <EtiquetaLabel dark>Informações</EtiquetaLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="font-normal leading-none tracking-wide text-[clamp(2rem,10vw,3rem)] md:text-[clamp(2.5rem,5vw,4.5rem)]"
              style={{
                fontFamily: T.display,
                color: T.gray700,
                letterSpacing: ".05em",
              }}
            >
              VENHA NOS <span style={{ color: T.greenMid }}>VISITAR</span>
            </h2>
          </Reveal>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* INFO LIST */}
          <div>
            {INFO_ITEMS.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div
                  className="flex gap-5 mb-5 items-start rounded-md"
                  style={{
                    padding: "1.2rem 1.4rem",
                    background: T.offWhite,
                    border: `1px solid ${T.greenDark}15`,
                    borderLeft: `3px solid ${T.greenMid}`,
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      background: T.greenDark,
                      color: T.white,
                    }}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <strong
                      className="block font-bold uppercase mb-1"
                      style={{
                        fontFamily: T.condensed,
                        fontSize: ".82rem",
                        color: T.gray700,
                        letterSpacing: ".06em",
                      }}
                    >
                      {item.label}
                    </strong>

                    <span
                      className="font-light whitespace-pre-line"
                      style={{
                        fontFamily: T.body,
                        fontSize: ".82rem",
                        color: T.gray500,
                        lineHeight: 1.6,
                      }}
                    >
                      {item.detail}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* MAP */}
          <Reveal delay={0.1}>
            <div
              className="rounded-lg overflow-hidden"
              style={{
                border: `2px solid ${T.greenDark}25`,
                boxShadow: "0 8px 32px rgba(0,0,0,.1)",
              }}
            >
              <iframe
                title="Maloca Bela Vista — Abaetetuba, Pará"
                src="https://www.google.com/maps?q=-1.7284406,-48.8942569&hl=pt-BR&z=15&output=embed"
                className="w-full h-[280px] md:h-[420px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div
                className="flex items-center gap-3 px-5 py-4"
                style={{
                  background: T.greenDark,
                }}
              >
                <MapPin size={14} color={T.greenLight} strokeWidth={2} />
                <span
                  className="font-semibold uppercase tracking-widest"
                  style={{
                    fontFamily: T.condensed,
                    fontSize: ".75rem",
                    letterSpacing: ".14em",
                    color: `${T.white}90`,
                  }}
                >
                  ABAETETUBA · PARÁ · BRASIL
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
