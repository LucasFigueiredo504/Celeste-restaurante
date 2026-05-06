import { motion } from "motion/react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--color-black)" }}
    >
      {/* Top border accent */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--color-brand-dark), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Ornament + name */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="w-6 h-px"
            style={{ background: "var(--color-brand-dark)" }}
          />
          <p
            className="font-display uppercase tracking-[.3em] text-xs"
            style={{
              color: "var(--color-brand-light)",
              fontFamily: "var(--font-display)",
            }}
          >
            Celeste
          </p>
          <div
            className="w-6 h-px"
            style={{ background: "var(--color-brand-dark)" }}
          />
        </motion.div>

        <p
          className="text-zinc-600 text-xs"
          style={{ fontFamily: "var(--font-body)" }}
        >
          © {year} Celeste Restaurante. Todos os direitos reservados.
        </p>

        <nav className="flex gap-6">
          {["Sobre", "Galeria", "Avaliações", "Contato"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-condensed uppercase tracking-widest text-[0.65rem] text-zinc-500 hover:text-zinc-200 transition-colors"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
