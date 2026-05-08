import { motion } from "motion/react";
import { Instagram, Facebook } from "lucide-react";
import logo from "../assets/logo_text.png";

const NAV_LINKS = ["Sobre", "Galeria", "Avaliações", "Contato"] as const;

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--color-black)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-20 flex flex-col items-center gap-12">
        {/* Nav links top */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-8 md:gap-14"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[0.62rem] tracking-[.2em] uppercase transition-colors duration-200"
              style={{
                fontFamily: "var(--font-condensed)",
                color: "rgba(237,232,213,0.35)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(237,232,213,0.85)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(237,232,213,0.35)")
              }
            >
              {item}
            </a>
          ))}
        </motion.div>

        {/* Single divider line */}
        <div
          className="w-full h-px"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />

        {/* Big centered logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <img
            src={logo}
            alt="Celeste"
            className="w-[clamp(14rem,45vw,28rem)] object-contain opacity-80"
          />
          <p
            className="text-[0.78rem] tracking-[0.18em] uppercase text-center"
            style={{
              fontFamily: "var(--font-condensed)",
              color: "rgba(237,232,213,0.28)",
            }}
          >
            Idealizado pela chef, Esther
          </p>
        </motion.div>

        {/* Single divider line */}
        <div
          className="w-full h-px"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />

        {/* Bottom bar — 3 equal cols so center is truly centered */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-3 items-center w-full gap-4"
        >
          {/* Social icons — left */}
          <div className="flex gap-4 justify-start">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Facebook, label: "Facebook" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="transition-colors duration-200"
                style={{ color: "rgba(237,232,213,0.28)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--color-accent-lt)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "rgba(237,232,213,0.28)")
                }
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright — center */}
          <p
            className="text-[0.55rem] tracking-[0.16em] uppercase text-center"
            style={{
              fontFamily: "var(--font-condensed)",
              color: "rgba(237,232,213,0.16)",
            }}
          >
            © {new Date().getFullYear()} Celeste o Restaurante
          </p>

          {/* Dev credit — right */}
          <div className="flex justify-end">
            <a
              href="https://next-frontend-portifolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.55rem] tracking-[0.14em] uppercase transition-colors duration-200"
              style={{
                fontFamily: "var(--font-condensed)",
                color: "rgba(237,232,213,0.16)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(237,232,213,0.45)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(237,232,213,0.16)")
              }
            >
              Desenvolvido por Lucas Figueiredo
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
