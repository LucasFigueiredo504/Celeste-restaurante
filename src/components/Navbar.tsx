import { useEffect, useState } from "react";
import { T } from "../lib/consts";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logo from "../assets/m_logo.png";

/* ─── Navbar ────────────────────────────────────────── */
const NAV_LINKS = [
  "Sobre",
  "Galeria",
  "Depoimentos",
  "Eventos",
  "Contato",
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center transition-all duration-300 px-6 md:px-12 py-3"
        style={{
          background: scrolled || menuOpen ? `${T.black}f0` : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? `1px solid ${T.greenDark}60`
              : "1px solid transparent",
        }}
      >
        {/* LOGO */}
        <a href="#" className="flex items-center">
          <img
            src={logo}
            alt="Maloca Bela Vista"
            className="w-12 h-12 md:w-16 md:h-16 object-contain"
          />
        </a>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex gap-10 list-none m-0 p-0">
          {NAV_LINKS.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="font-semibold uppercase transition-colors duration-200 text-[0.8rem] tracking-[.18em]"
                style={{
                  fontFamily: T.condensed,
                  color: "rgba(245,243,238,.8)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = T.greenLight)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(245,243,238,.8)")
                }
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded border"
          style={{
            borderColor: `${T.greenDark}80`,
            color: T.white,
          }}
          aria-label="Menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="md:hidden fixed left-0 right-0 z-40 flex flex-col gap-1 p-6"
            style={{
              top: 64,
              background: `${T.black}f8`,
              backdropFilter: "blur(16px)",
              borderBottom: `1px solid ${T.greenDark}60`,
            }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="font-semibold uppercase tracking-widest block py-3 text-[1.4rem]"
                style={{
                  fontFamily: T.condensed,
                  color: "rgba(245,243,238,.85)",
                  letterSpacing: ".18em",
                  borderBottom: `1px solid ${T.greenDark}30`,
                }}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
