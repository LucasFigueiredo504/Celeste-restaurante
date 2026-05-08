import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logo from "../assets/logo_text.png";

const NAV_LINKS = ["Sobre", "Galeria", "Avaliações", "Contato"] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const fn = () => {
      const current = window.scrollY;
      setScrolled(current > 60);
      if (current < lastScrollY.current) {
        setVisible(true);
      } else if (current > 80) {
        setVisible(false);
        setMenuOpen(false);
      }
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: visible ? 0 : "-120%", opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between rounded-full mx-4 mt-2 items-center transition-colors duration-300 px-6 md:px-10 py-3"
        style={{
          background:
            scrolled || menuOpen
              ? "color-mix(in srgb, var(--color-brand-mid) 94%, transparent)"
              : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        }}
      >
        {/* LOGO */}
        <motion.a
          href="#"
          className="flex items-center"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img
            src={logo}
            alt="Celeste"
            className="w-12 h-12 md:w-16 md:h-16 object-contain"
          />
        </motion.a>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex gap-10 list-none m-0 p-0">
          {NAV_LINKS.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.2 + i * 0.08,
                ease: "easeOut",
              }}
            >
              <a
                href={`#${item.toLowerCase()}`}
                className="font-display font-semibold uppercase transition-colors duration-200 text-[0.7rem] tracking-[.18em] text-white/80 hover:text-white"
              >
                {item}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <motion.button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full text-white"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </motion.nav>

      {/* MOBILE DRAWER — same pill shape as navbar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="md:hidden fixed z-40 flex flex-col mx-4 rounded-3xl overflow-hidden mt-6"
            style={{
              top: 76,
              left: 0,
              right: 0,
              background:
                "color-mix(in srgb, var(--color-brand-mid) 97%, transparent)",
              backdropFilter: "blur(16px)",
            }}
          >
            {NAV_LINKS.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.06 }}
                className="font-condensed font-semibold uppercase tracking-[.18em] block py-4 px-8 text-[1.2rem] text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                style={{
                  borderBottom:
                    i < NAV_LINKS.length - 1
                      ? "1px solid rgba(255,255,255,0.1)"
                      : "none",
                }}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
