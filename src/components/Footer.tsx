import { Facebook, Instagram } from "lucide-react";
import divider from "../assets/Divider.svg";
import logo from "../assets/m_logo.png";
import type { FooterCol } from "../types/types";
import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";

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

function FooterReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.8, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Footer() {
  return (
    <>
      <div className="w-full h-5 relative bg-white">
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-black"
          style={{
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

      <footer className="bg-black px-6 py-12 md:px-12 md:py-16 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* GRID */}
          <div
            className="mb-12 pb-12 border-b grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16"
            style={{ borderColor: "rgba(245,243,238,.08)" }}
          >
            {/* LOGO + TEXT */}
            <FooterReveal delay={0}>
              <div className="lg:col-span-1">
                <img
                  src={logo}
                  alt="Maloca Bela Vista"
                  className="object-contain mb-4"
                  style={{ height: 100, width: 100 }}
                />
                <p
                  className="font-body font-light max-w-[220px] text-[.82rem] leading-[1.8]"
                  style={{ color: "rgba(245,243,238,.35)" }}
                >
                  Bar e espaço de eventos à beira do rio, em Abaetetuba, Pará.
                  Um lugar com alma amazônica para seus momentos especiais.
                </p>
              </div>
            </FooterReveal>

            {/* COLS */}
            {FOOTER_COLS.map((col, i) => (
              <FooterReveal key={col.title} delay={0.1 + i * 0.1}>
                <div>
                  <h4 className="font-condensed uppercase font-bold mb-5 text-green-light text-[.72rem] tracking-[.22em]">
                    {col.title}
                  </h4>
                  <ul className="list-none p-0 m-0">
                    {col.links.map((l) => (
                      <li key={l} className="mb-3">
                        <a
                          href="#"
                          className="font-body font-light no-underline text-[.82rem]"
                          style={{ color: "rgba(245,243,238,.38)" }}
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </FooterReveal>
            ))}
          </div>

          {/* BOTTOM */}
          <FooterReveal delay={0.4}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p
                className="font-body font-light text-[.75rem]"
                style={{ color: "rgba(245,243,238,.28)" }}
              >
                © 2026 Maloca Bela Vista · Abaetetuba, Pará
              </p>

              <div className="flex gap-4 justify-center flex-1">
                {[<Instagram size={14} />, <Facebook size={14} />].map(
                  (icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex items-center justify-center w-9 h-9 rounded transition-colors duration-200 text-green-light"
                      style={{
                        border:
                          "1px solid color-mix(in srgb, var(--color-green-dark) 70%, transparent)",
                      }}
                    >
                      {icon}
                    </a>
                  ),
                )}
              </div>

              <p
                className="font-body font-light text-right text-[.75rem]"
                style={{ color: "rgba(245,243,238,.28)" }}
              >
                Desenvolvido por{" "}
                <a
                  href="https://next-frontend-portifolio.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-green-light duration-300"
                >
                  Lucas Figueiredo
                </a>
              </p>
            </div>
          </FooterReveal>
        </div>
      </footer>
    </>
  );
}
