import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Users,
  CheckCircle,
  Home,
  Star,
  Music,
  Instagram,
  Facebook,
  Menu,
  X,
} from "lucide-react";
import pattern from "./assets/pattern.png";
import bg from "./assets/bg.jpg";
import logo from "./assets/m_logo.png";
import food from "./assets/food.jpg";
import drinks from "./assets/drink.jpg";

/* ─── Google Fonts ─────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Barlow:wght@300;400;500&display=swap";
document.head.appendChild(fontLink);

/* ─── Responsive breakpoints ────────────────────────── */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isMobile;
}

function useIsTablet() {
  const [isTablet, setIsTablet] = useState(window.innerWidth < 1024);
  useEffect(() => {
    const fn = () => setIsTablet(window.innerWidth < 1024);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isTablet;
}

/* ─── Palette ───────────────────────────────────────── */
const T = {
  black: "#0c0d0b",
  dark: "#141a10",
  darkMid: "#1c2718",
  greenDark: "#2b5218",
  greenMid: "#3d7a22",
  greenLight: "#5aaa2e",
  gold: "#c8821a",
  goldLt: "#dfa040",
  white: "#f5f3ee",
  offWhite: "#eceae4",
  gray700: "#2e2e2b",
  gray500: "#797872",
  gray300: "#a8a5a0",
  display: "'Bebas Neue', 'Barlow Condensed', sans-serif",
  condensed: "'Barlow Condensed', 'Oswald', sans-serif",
  body: "'Barlow', sans-serif",
} as const;

/* ─── Types ─────────────────────────────────────────── */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}
interface EventoItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}
interface InfoItem {
  icon: React.ReactNode;
  label: string;
  detail: string;
}
interface FooterCol {
  title: string;
  links: string[];
}

/* ─── Reveal ────────────────────────────────────────── */
function Reveal({ children, delay = 0, y = 20 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.8, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── EtiquetaLabel ─────────────────────────────────── */
function EtiquetaLabel({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: ".6rem",
        marginBottom: "1.2rem",
      }}
    >
      <div style={{ width: 24, height: 1, background: T.gold, opacity: 0.7 }} />
      <span
        style={{
          fontFamily: T.condensed,
          fontSize: ".72rem",
          letterSpacing: ".28em",
          textTransform: "uppercase",
          color: dark ? T.gold : T.goldLt,
          fontWeight: 600,
        }}
      >
        {children}
      </span>
      <div style={{ width: 24, height: 1, background: T.gold, opacity: 0.7 }} />
    </div>
  );
}

/* ─── Navbar ────────────────────────────────────────── */
const NAV_LINKS = ["Sobre", "Eventos", "Galeria", "Contato"] as const;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: isMobile ? "0.7rem 1.5rem" : "0.7rem 3rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled || menuOpen ? `${T.black}f0` : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? `1px solid ${T.greenDark}60`
              : "1px solid transparent",
          transition: "all 0.35s ease",
        }}
      >
        <a
          href="#"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src={logo}
            alt="Maloca Bela Vista"
            style={{
              height: isMobile ? 48 : 64,
              width: isMobile ? 48 : 64,
              objectFit: "contain",
            }}
          />
        </a>

        {/* Desktop nav */}
        {!isMobile && (
          <ul
            style={{
              display: "flex",
              gap: "2.5rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {NAV_LINKS.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  style={{
                    fontFamily: T.condensed,
                    color: "rgba(245,243,238,.8)",
                    fontSize: ".8rem",
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color .2s",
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
        )}

        {/* Burger button */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: "none",
              border: `1px solid ${T.greenDark}80`,
              borderRadius: 4,
              color: T.white,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              padding: 0,
            }}
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            style={{
              position: "fixed",
              top: 64,
              left: 0,
              right: 0,
              zIndex: 99,
              background: `${T.black}f8`,
              backdropFilter: "blur(16px)",
              borderBottom: `1px solid ${T.greenDark}60`,
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.2rem",
            }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: T.condensed,
                  color: "rgba(245,243,238,.85)",
                  fontSize: "1.4rem",
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  fontWeight: 600,
                  padding: "0.75rem 0",
                  borderBottom: `1px solid ${T.greenDark}30`,
                  display: "block",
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

/* ─── Hero ──────────────────────────────────────────── */
function Hero() {
  const isMobile = useIsMobile();

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        background: T.black,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.22,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${pattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "800px",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(to bottom, ${T.black}95 0%, ${T.dark}60 50%, ${T.black}ee 100%)`,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: isMobile ? "2rem 1.5rem" : "2rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: ".8rem",
            marginBottom: "2.5rem",
            padding: ".5rem 1.8rem",
            border: `1px solid ${T.gold}45`,
            borderRadius: 2,
          }}
        >
          <div style={{ width: 28, height: 1, background: `${T.gold}70` }} />
          <span
            style={{
              fontFamily: T.condensed,
              fontSize: isMobile ? ".6rem" : ".68rem",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: T.goldLt,
              fontWeight: 600,
            }}
          >
            Bar &amp; Eventos — Abaetetuba, Pará
          </span>
          <div style={{ width: 28, height: 1, background: `${T.gold}70` }} />
        </motion.div>

        {/* Hero title — text instead of logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{ marginBottom: "1rem" }}
        >
          <div
            style={{
              fontFamily: T.display,
              fontSize: isMobile
                ? "clamp(4.5rem, 22vw, 7rem)"
                : "clamp(6rem, 14vw, 11rem)",
              fontWeight: 400,
              color: T.white,
              lineHeight: 0.88,
              letterSpacing: ".06em",
            }}
          >
            MALOCA
          </div>
          <div
            style={{
              fontFamily: T.display,
              fontSize: isMobile
                ? "clamp(1.6rem, 8vw, 2.8rem)"
                : "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 400,
              color: T.greenLight,
              lineHeight: 1.1,
              letterSpacing: ".25em",
              marginTop: isMobile ? "0.3rem" : "0.5rem",
            }}
          >
            BELA VISTA
          </div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            width: "100%",
            maxWidth: 480,
            height: 1,
            margin: "0 auto 1.2rem",
            background: `linear-gradient(to right, transparent, ${T.gold}70, transparent)`,
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          style={{
            fontFamily: T.condensed,
            fontSize: isMobile
              ? "clamp(.8rem, 3vw, 1rem)"
              : "clamp(1rem, 2.5vw, 1.4rem)",
            fontWeight: 300,
            color: `${T.white}80`,
            letterSpacing: ".35em",
            textTransform: "uppercase",
          }}
        >
          Bar &amp; Espaço de Eventos
        </motion.p>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────── */
function About() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  return (
    <section
      id="sobre"
      style={{
        padding: isMobile ? "5rem 1.5rem" : "8rem 3rem",
        background: T.white,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isTablet ? "1fr" : "1fr 1fr",
          gap: isTablet ? "3rem" : "6rem",
          alignItems: "center",
        }}
      >
        {!isTablet && (
          <Reveal>
            <div style={{ position: "relative", height: 520 }}>
              <div
                style={{
                  position: "absolute",
                  top: -16,
                  left: -16,
                  width: 110,
                  height: 110,
                  border: `1px solid ${T.gold}40`,
                  borderRadius: "50%",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "72%",
                  height: "75%",
                  borderRadius: 4,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: `2px solid ${T.offWhite}`,
                  boxShadow: "0 12px 40px rgba(0,0,0,.15)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: "55%",
                  height: "50%",
                  borderRadius: 4,
                  border: `4px solid ${T.white}`,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  boxShadow: "0 8px 30px rgba(0,0,0,.12)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "52%",
                  left: "68%",
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: T.greenDark,
                  border: `3px solid ${T.white}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: T.display,
                    fontSize: "1.1rem",
                    color: T.goldLt,
                  }}
                >
                  ★
                </span>
              </div>
            </div>
          </Reveal>
        )}

        {/* On tablet/mobile — show image inline at top */}
        {isTablet && (
          <Reveal>
            <div
              style={{
                width: "100%",
                height: isMobile ? 240 : 340,
                borderRadius: 6,
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 12px 40px rgba(0,0,0,.12)",
              }}
            />
          </Reveal>
        )}

        <div>
          <Reveal>
            <EtiquetaLabel dark>Sobre Nós</EtiquetaLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              style={{
                fontFamily: T.display,
                fontSize: isMobile
                  ? "clamp(2.2rem, 10vw, 3.5rem)"
                  : "clamp(2.8rem, 5vw, 4.5rem)",
                fontWeight: 400,
                color: T.gray700,
                lineHeight: 0.95,
                marginBottom: "1.5rem",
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
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            >
              <div style={{ width: 40, height: 1, background: T.greenDark }} />
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: T.gold,
                }}
              />
              <div
                style={{ flex: 1, height: 1, background: `${T.greenDark}30` }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p
              style={{
                fontFamily: T.body,
                fontSize: ".95rem",
                lineHeight: 1.9,
                color: T.gray500,
                marginBottom: "1.2rem",
                fontWeight: 300,
              }}
            >
              Localizado às margens do rio, a Maloca Bela Vista é um bar e
              espaço de eventos que combina a beleza natural da região amazônica
              com estrutura completa para a realização dos seus eventos mais
              especiais.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p
              style={{
                fontFamily: T.body,
                fontSize: ".95rem",
                lineHeight: 1.9,
                color: T.gray500,
                marginBottom: "2.5rem",
                fontWeight: 300,
              }}
            >
              Aniversários, confraternizações, reuniões empresariais ou
              simplesmente um fim de tarde com os amigos — aqui, cada momento se
              torna uma experiência única.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "1.2rem 1.5rem",
                background: T.offWhite,
                borderRadius: 4,
                border: `1px solid ${T.greenDark}20`,
                borderLeft: `3px solid ${T.greenMid}`,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: T.greenDark,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: T.display,
                  fontSize: "1rem",
                  color: T.white,
                  flexShrink: 0,
                  letterSpacing: ".05em",
                }}
              >
                AP
              </div>
              <div>
                <strong
                  style={{
                    display: "block",
                    fontFamily: T.condensed,
                    fontSize: ".9rem",
                    fontWeight: 700,
                    color: T.gray700,
                    letterSpacing: ".05em",
                  }}
                >
                  Ana Paes
                </strong>
                <span
                  style={{
                    fontFamily: T.body,
                    fontSize: ".75rem",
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

/* ─── Eventos ───────────────────────────────────────── */
const EVENTOS: EventoItem[] = [
  {
    icon: <Users size={22} strokeWidth={1.5} />,
    title: "CONFRATERNIZAÇÕES",
    desc: "Reuniões de amigos, colegas e familiares com estrutura completa, cardápio personalizado e ambiente descontraído à beira do rio.",
  },
  {
    icon: <Star size={22} strokeWidth={1.5} />,
    title: "ANIVERSÁRIOS",
    desc: "Comemore com estilo! Decoração personalizada, cardápio especial e vista deslumbrante para tornar seu aniversário único.",
  },
  {
    icon: <CheckCircle size={22} strokeWidth={1.5} />,
    title: "EVENTOS CORPORATIVOS",
    desc: "Reuniões, workshops e confraternizações empresariais com estrutura profissional e ambiente inspirador.",
  },
  {
    icon: <Home size={22} strokeWidth={1.5} />,
    title: "FESTAS PRIVADAS",
    desc: "Espaço exclusivo para sua celebração privada com serviço personalizado, drinks artesanais e culinária local.",
  },
  {
    icon: <Clock size={22} strokeWidth={1.5} />,
    title: "HAPPY HOUR",
    desc: "Tardes e noites especiais com drinks exclusivos, petiscos e a melhor vista do rio para relaxar após o trabalho.",
  },
  {
    icon: <Music size={22} strokeWidth={1.5} />,
    title: "SHOWS & APRESENTAÇÕES",
    desc: "Espaço amplo para shows ao vivo, apresentações culturais e festivais com o pôr do sol amazônico como cenário.",
  },
];

function Eventos() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(3, 1fr)";

  return (
    <section
      id="eventos"
      style={{
        padding: isMobile ? "5rem 1.5rem" : "8rem 3rem",
        background: T.dark,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(to right, transparent, ${T.gold}50, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${pattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "600px",
          opacity: 0.04,
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: isMobile ? "3rem" : "5rem",
          }}
        >
          <Reveal>
            <EtiquetaLabel>Nossos Serviços</EtiquetaLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              style={{
                fontFamily: T.display,
                fontSize: isMobile
                  ? "clamp(2.5rem, 10vw, 4rem)"
                  : "clamp(3rem, 6vw, 5.5rem)",
                fontWeight: 400,
                color: T.white,
                lineHeight: 0.92,
                letterSpacing: ".06em",
              }}
            >
              EVENTOS PARA
              <br />
              <span style={{ color: T.greenLight }}>CADA OCASIÃO</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p
              style={{
                fontFamily: T.body,
                fontSize: ".9rem",
                color: `${T.white}55`,
                maxWidth: 440,
                margin: "1.4rem auto 0",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              Estrutura completa, gastronomia e atendimento excepcional para
              tornar sua celebração inesquecível.
            </p>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: cols,
            gap: "1.5rem",
          }}
        >
          {EVENTOS.map((ev, i) => (
            <Reveal key={ev.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4, boxShadow: `0 16px 40px rgba(0,0,0,.4)` }}
                transition={{ duration: 0.25 }}
                style={{
                  background: T.darkMid,
                  border: `1px solid ${T.greenDark}60`,
                  borderTop: `3px solid ${T.greenMid}`,
                  borderRadius: 6,
                  padding: "2rem 1.8rem 2rem",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                  height: "100%",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: ".5rem",
                    right: "1rem",
                    fontFamily: T.display,
                    fontSize: "4.5rem",
                    color: `${T.greenDark}40`,
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 6,
                    background: `${T.greenDark}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.4rem",
                    color: T.greenLight,
                  }}
                >
                  {ev.icon}
                </div>
                <h3
                  style={{
                    fontFamily: T.display,
                    fontSize: "1.45rem",
                    fontWeight: 400,
                    color: T.white,
                    marginBottom: ".7rem",
                    letterSpacing: ".06em",
                  }}
                >
                  {ev.title}
                </h3>
                <div
                  style={{
                    width: 28,
                    height: 2,
                    background: T.gold,
                    marginBottom: ".9rem",
                    borderRadius: 1,
                  }}
                />
                <p
                  style={{
                    fontFamily: T.body,
                    fontSize: ".85rem",
                    color: `${T.white}55`,
                    lineHeight: 1.85,
                    fontWeight: 300,
                  }}
                >
                  {ev.desc}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Gallery ───────────────────────────────────────── */
const GALLERY: { src: string }[] = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
  },
];

function Gallery() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  return (
    <section id="galeria" style={{ background: T.black }}>
      <div
        style={{
          padding: isMobile ? "4rem 1.5rem 2rem" : "6rem 3rem 4rem",
          textAlign: "center",
        }}
      >
        <Reveal>
          <EtiquetaLabel>Galeria</EtiquetaLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            style={{
              fontFamily: T.display,
              fontSize: isMobile
                ? "clamp(2.5rem, 10vw, 4rem)"
                : "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 400,
              color: T.white,
              lineHeight: 0.9,
              letterSpacing: ".06em",
            }}
          >
            NOSSO <span style={{ color: T.greenLight }}>ESPAÇO</span>
          </h2>
        </Reveal>
      </div>

      {isMobile ? (
        /* Mobile: single column */
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {GALLERY.map((g, i) => (
            <div key={i} style={{ height: 220, overflow: "hidden" }}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url('${g.src}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ))}
        </div>
      ) : isTablet ? (
        /* Tablet: 2 columns */
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 3,
          }}
        >
          {GALLERY.map((g, i) => (
            <div
              key={i}
              style={{
                height: 260,
                overflow: "hidden",
                ...(i === 0 ? { gridColumn: "span 2", height: 320 } : {}),
              }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url('${g.src}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Desktop: original mosaic */
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gridTemplateRows: "280px 280px",
            gap: 3,
          }}
        >
          {GALLERY.map((g, i) => (
            <motion.div
              key={i}
              whileHover={{ opacity: 0.88 }}
              transition={{ duration: 0.3 }}
              style={{
                overflow: "hidden",
                position: "relative",
                ...(i === 0 ? { gridColumn: "span 2", gridRow: "span 2" } : {}),
                ...(i === 3 ? { gridColumn: "span 2" } : {}),
              }}
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.5 }}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url('${g.src}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, ${T.greenDark}35, transparent)`,
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─── Info ──────────────────────────────────────────── */
const INFO_ITEMS: InfoItem[] = [
  {
    icon: <Clock size={16} strokeWidth={1.5} />,
    label: "Horário de Funcionamento",
    detail: "Terça a Domingo: 17h às 00h\nSegunda-feira: Fechado",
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
    detail: "Abaetetuba, Pará — Brasil\nÀs margens do Rio",
  },
];

function Info() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  return (
    <section
      id="contato"
      style={{
        padding: isMobile ? "5rem 1.5rem" : "8rem 3rem",
        background: T.white,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <Reveal>
            <EtiquetaLabel dark>Informações</EtiquetaLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              style={{
                fontFamily: T.display,
                fontSize: isMobile
                  ? "clamp(2rem, 10vw, 3rem)"
                  : "clamp(2.5rem, 5vw, 4.5rem)",
                fontWeight: 400,
                color: T.gray700,
                lineHeight: 0.95,
                letterSpacing: ".05em",
              }}
            >
              VENHA NOS <span style={{ color: T.greenMid }}>VISITAR</span>
            </h2>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "1fr" : "1fr 1fr",
            gap: isTablet ? "2rem" : "4rem",
            alignItems: "start",
          }}
        >
          <div>
            {INFO_ITEMS.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div
                  style={{
                    display: "flex",
                    gap: "1.2rem",
                    marginBottom: "1.2rem",
                    alignItems: "flex-start",
                    padding: "1.2rem 1.4rem",
                    background: T.offWhite,
                    borderRadius: 6,
                    border: `1px solid ${T.greenDark}15`,
                    borderLeft: `3px solid ${T.greenMid}`,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 4,
                      background: T.greenDark,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: T.greenLight,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <strong
                      style={{
                        display: "block",
                        fontFamily: T.condensed,
                        fontSize: ".82rem",
                        fontWeight: 700,
                        color: T.gray700,
                        marginBottom: ".2rem",
                        letterSpacing: ".06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.label}
                    </strong>
                    <span
                      style={{
                        fontFamily: T.body,
                        fontSize: ".82rem",
                        color: T.gray500,
                        lineHeight: 1.6,
                        whiteSpace: "pre-line",
                        fontWeight: 300,
                      }}
                    >
                      {item.detail}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div
              style={{
                borderRadius: 8,
                overflow: "hidden",
                border: `2px solid ${T.greenDark}25`,
                boxShadow: "0 8px 32px rgba(0,0,0,.1)",
              }}
            >
              <iframe
                title="Maloca Bela Vista — Abaetetuba, Pará"
                src="https://www.google.com/maps?q=-1.7284406,-48.8942569&hl=pt-BR&z=15&output=embed"
                width="100%"
                height={isMobile ? "280" : "420"}
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div
                style={{
                  padding: "1rem 1.4rem",
                  background: T.greenDark,
                  display: "flex",
                  alignItems: "center",
                  gap: ".7rem",
                }}
              >
                <MapPin size={14} color={T.greenLight} strokeWidth={2} />
                <span
                  style={{
                    fontFamily: T.condensed,
                    fontSize: ".75rem",
                    letterSpacing: ".14em",
                    color: `${T.white}90`,
                    fontWeight: 600,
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

/* ─── Footer ────────────────────────────────────────── */
const FOOTER_COLS: FooterCol[] = [
  { title: "Navegação", links: ["Sobre", "Eventos", "Galeria", "Contato"] },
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

function Footer() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  return (
    <footer
      style={{
        background: T.black,
        padding: isMobile ? "3rem 1.5rem 2rem" : "4rem 3rem 2rem",
        borderTop: `1px solid ${T.greenDark}50`,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "1fr 1fr"
                : "2fr 1fr 1fr 1fr",
            gap: isMobile ? "2.5rem" : "4rem",
            marginBottom: "3rem",
            paddingBottom: "3rem",
            borderBottom: `1px solid ${T.white}08`,
          }}
        >
          <div>
            <img
              src={logo}
              alt="Maloca Bela Vista"
              style={{
                height: 100,
                width: 100,
                objectFit: "contain",
                marginBottom: "1rem",
              }}
            />
            <p
              style={{
                fontFamily: T.body,
                fontSize: ".82rem",
                lineHeight: 1.8,
                color: `${T.white}35`,
                maxWidth: 220,
                fontWeight: 300,
              }}
            >
              Bar e espaço de eventos à beira do rio, em Abaetetuba, Pará. Um
              lugar com alma amazônica para seus momentos especiais.
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4
                style={{
                  fontFamily: T.condensed,
                  fontSize: ".72rem",
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: T.greenLight,
                  marginBottom: "1.2rem",
                  fontWeight: 700,
                }}
              >
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((l) => (
                  <li key={l} style={{ marginBottom: ".7rem" }}>
                    <a
                      href="#"
                      style={{
                        fontFamily: T.body,
                        fontSize: ".82rem",
                        color: `${T.white}38`,
                        textDecoration: "none",
                        fontWeight: 300,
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

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              fontFamily: T.body,
              fontSize: ".75rem",
              color: `${T.white}28`,
              fontWeight: 300,
            }}
          >
            © 2026 Maloca Bela Vista · Abaetetuba, Pará
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flex: 1,
            }}
          >
            {[<Instagram size={14} />, <Facebook size={14} />].map(
              (icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 4,
                    border: `1px solid ${T.greenDark}70`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: T.greenLight,
                    textDecoration: "none",
                  }}
                >
                  {icon}
                </a>
              ),
            )}
          </div>

          <p
            style={{
              fontFamily: T.body,
              fontSize: ".75rem",
              color: `${T.white}28`,
              fontWeight: 300,
              textAlign: "right",
            }}
          >
            Desenvolvido por{" "}
            <a
              href="https://next-frontend-portifolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline" }}
            >
              Lucas Figueiredo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ───────────────────────────────────────────── */
export default function App() {
  return (
    <div
      style={{
        fontFamily: T.body,
        background: T.black,
        color: T.white,
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Eventos />
      <Gallery />
      <Info />
      <Footer />
    </div>
  );
}
