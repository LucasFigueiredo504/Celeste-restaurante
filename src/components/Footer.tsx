import { Facebook, Instagram } from "lucide-react";
import divider from "../assets/divider.svg";
import logo from "../assets/m_logo.png";
import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";

export interface FooterCol {
  title: string;
  links: { title: string; link: string }[];
}

const FOOTER_COLS: FooterCol[] = [
  {
    title: "Navegação",
    links: [
      { title: "Sobre", link: "/#sobre" },
      { title: "Galeria", link: "/#galeria" },
      { title: "Depoimentos", link: "/#depoimentos" },
      { title: "Contato", link: "/#contato" },
    ],
  },
  {
    title: "Contato",
    links: [
      { title: "WhatsApp", link: "https://wa.me/91992217356" },
      {
        title: "Instagram",
        link: "https://www.instagram.com/malocabelavista/",
      },
      {
        title: "Facebook",
        link: "https://www.facebook.com/p/MALOCA-BELA-VISTA-100077718154641/",
      },
    ],
  },
];

function FooterReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      className={className}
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
            {/* LOGO + TEXT — spans 2 cols so nav cols sit aligned to the right */}
            <FooterReveal delay={0} className="lg:col-span-2">
              <div>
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
                  Bar e espaço de eventos em Abaetetuba, Pará. Um lugar com alma
                  amazônica para seus momentos especiais.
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
                      <li key={l.title} className="mb-3">
                        <a
                          href={l.link}
                          className="font-body font-light no-underline text-[.82rem]"
                          style={{ color: "rgba(245,243,238,.38)" }}
                        >
                          {l.title}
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
                {[
                  {
                    link: "https://www.instagram.com/malocabelavista/",
                    icon: <Instagram size={14} />,
                  },
                  {
                    link: "https://www.facebook.com/p/MALOCA-BELA-VISTA-100077718154641/",
                    icon: <Facebook size={14} />,
                  },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="blank"
                    className="flex items-center justify-center w-9 h-9 rounded transition-colors duration-200 text-green-light"
                    style={{
                      border:
                        "1px solid color-mix(in srgb, var(--color-green-dark) 70%, transparent)",
                    }}
                  >
                    {item.icon}
                  </a>
                ))}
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
