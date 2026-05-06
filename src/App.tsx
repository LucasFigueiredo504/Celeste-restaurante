import { Footer } from "./components/Footer";
import { Info } from "./components/Info";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Navbar } from "./components/Navbar";
import { DeliveryCTA } from "./components/DeliveryCTA";

/* ─── Google Fonts ─────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Barlow:wght@300;400;500&display=swap";
document.head.appendChild(fontLink);

/* ─── EtiquetaLabel ─────────────────────────────────── */
export function EtiquetaLabel({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3 mb-5">
      <div className={`h-px w-6 opacity-70 ${dark ? "bg-gold" : "bg-gold"}`} />
      <span
        className={`font-condensed text-xs font-semibold uppercase tracking-[.28em] ${
          dark ? "text-brand-mid" : "text-brand-mid"
        }`}
      >
        {children}
      </span>
      <div className={`h-px w-6 opacity-70 ${dark ? "bg-gold" : "bg-gold"}`} />
    </div>
  );
}

/* ─── App ───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="font-body bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Gallery />

      <Testimonials />
      <Info />
      <Footer />
    </div>
  );
}
