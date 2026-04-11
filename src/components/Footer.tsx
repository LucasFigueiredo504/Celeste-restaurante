import { Facebook, Instagram } from "lucide-react";
import { T } from "../lib/consts";
import divider from "../assets/Divider.svg";
import logo from "../assets/m_logo.png";
import type { FooterCol } from "../types/types";

/* ─── Footer ────────────────────────────────────────── */
const FOOTER_COLS: FooterCol[] = [
  {
    title: "Navegação",
    links: ["Sobre", "Galeria", "Depoimentos", "Eventos", "Contato"],
  },
  {
    title: "Serviços",
    links: [
      "Aniversários",
      "Confraternizações",
      "Eventos Corporativos",
      "Shows & Festas",
    ],
  },
  { title: "Contato", links: ["WhatsApp", "Instagram", "Facebook", "E-mail"] },
];

export function Footer() {
  return (
    <>
      <div className="w-full h-5 relative" style={{ background: T.white }}>
        <div
          className="absolute bottom-0 left-0 w-full h-full"
          style={{
            background: T.black,
            WebkitMaskImage: `url(${divider})`,
            WebkitMaskRepeat: "repeat-x",
            WebkitMaskSize: "auto 100%",
            WebkitMaskPosition: "bottom center",
            maskImage: `url(${divider})`,
            maskRepeat: "repeat-x",
            maskSize: "auto 100%",
            maskPosition: "bottom center",
            transform: "scaleY(-1)",
          }}
        />
      </div>

      <footer
        className="px-6 py-12 md:px-12 md:py-16 pb-8"
        style={{ background: T.black }}
      >
        <div className="max-w-6xl mx-auto">
          {/* GRID */}
          <div
            className="
              mb-12 pb-12 border-b
              grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
              gap-10 md:gap-16
            "
            style={{ borderColor: `${T.white}08` }}
          >
            {/* LOGO + TEXT */}
            <div className="lg:col-span-1">
              <img
                src={logo}
                alt="Maloca Bela Vista"
                className="object-contain mb-4"
                style={{ height: 100, width: 100 }}
              />
              <p
                className="font-light max-w-[220px]"
                style={{
                  fontFamily: T.body,
                  fontSize: ".82rem",
                  lineHeight: 1.8,
                  color: `${T.white}35`,
                }}
              >
                Bar e espaço de eventos à beira do rio, em Abaetetuba, Pará. Um
                lugar com alma amazônica para seus momentos especiais.
              </p>
            </div>

            {/* COLS */}
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h4
                  className="uppercase font-bold mb-5"
                  style={{
                    fontFamily: T.condensed,
                    fontSize: ".72rem",
                    letterSpacing: ".22em",
                    color: T.greenLight,
                  }}
                >
                  {col.title}
                </h4>

                <ul className="list-none p-0 m-0">
                  {col.links.map((l) => (
                    <li key={l} className="mb-3">
                      <a
                        href="#"
                        className="no-underline font-light"
                        style={{
                          fontFamily: T.body,
                          fontSize: ".82rem",
                          color: `${T.white}38`,
                        }}
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* BOTTOM */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              className="font-light"
              style={{
                fontFamily: T.body,
                fontSize: ".75rem",
                color: `${T.white}28`,
              }}
            >
              © 2026 Maloca Bela Vista · Abaetetuba, Pará
            </p>

            <div className="flex gap-4 justify-center flex-1">
              {[<Instagram size={14} />, <Facebook size={14} />].map(
                (icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-center justify-center w-9 h-9 rounded transition-colors duration-200"
                    style={{
                      border: `1px solid ${T.greenDark}70`,
                      color: T.greenLight,
                    }}
                  >
                    {icon}
                  </a>
                ),
              )}
            </div>

            <p
              className="font-light text-right"
              style={{
                fontFamily: T.body,
                fontSize: ".75rem",
                color: `${T.white}28`,
              }}
            >
              Desenvolvido por{" "}
              <a
                href="https://next-frontend-portifolio.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Lucas Figueiredo
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
