import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { InfoItem } from "../types/types";
import { EtiquetaLabel, Reveal } from "../App";

const INFO_ITEMS: InfoItem[] = [
  {
    icon: <Clock size={16} strokeWidth={1.5} />,
    label: "Horário de Funcionamento",
    detail: "Quinta a Domingo: 16h às 00h\nSegunda a Quarta: Fechado",
  },
  {
    icon: <Phone size={16} strokeWidth={1.5} />,
    label: "WhatsApp — Ana Paes",
    detail: "(91) 9 9221-7356\nReservas e Informações",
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
    <section id="contato" className="px-6 py-20 md:px-12 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <Reveal>
            <EtiquetaLabel dark>Informações</EtiquetaLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display font-normal text-gray-700 leading-none tracking-[.05em] text-[clamp(2rem,10vw,3rem)] md:text-[clamp(2.5rem,5vw,4.5rem)]">
              VENHA NOS <span className="text-green-mid">VISITAR</span>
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
                  className="flex gap-5 mb-5 items-start rounded-md bg-off-white"
                  style={{
                    padding: "1.2rem 1.4rem",
                    border:
                      "1px solid color-mix(in srgb, var(--color-green-dark) 15%, transparent)",
                    borderLeft: "3px solid var(--color-green-mid)",
                  }}
                >
                  <div className="flex items-center justify-center rounded shrink-0 w-9 h-9 bg-green-dark text-white">
                    {item.icon}
                  </div>

                  <div>
                    <strong className="font-condensed block font-bold uppercase text-gray-700 text-[.82rem] tracking-[.06em] mb-1">
                      {item.label}
                    </strong>
                    <span className="font-body font-light text-gray-600 whitespace-pre-line text-[.82rem] leading-[1.6]">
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
                border:
                  "2px solid color-mix(in srgb, var(--color-green-dark) 25%, transparent)",
                boxShadow: "0 8px 32px rgba(0,0,0,.1)",
              }}
            >
              <iframe
                title="Maloca Bela Vista — Abaetetuba, Pará"
                src="https://www.google.com/maps?q=Maloca+Bela+Vista+Abaetetuba&hl=pt-BR&z=17&output=embed"
                className="w-full h-[280px] md:h-[430px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="flex items-center gap-3 px-5 py-4 bg-green-dark">
                <MapPin
                  size={14}
                  className="text-green-light"
                  strokeWidth={2}
                />
                <span
                  className="font-condensed font-semibold uppercase tracking-[.14em] text-[.75rem]"
                  style={{ color: "rgba(245,243,238,.9)" }}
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
