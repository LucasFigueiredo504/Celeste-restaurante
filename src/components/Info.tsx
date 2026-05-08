import { motion } from "motion/react";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" } as const,
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const HOURS = [
  { day: "Ter – Qui", time: "12h – 23h", closed: false },
  { day: "Sex – Sáb", time: "12h – 00h", closed: false },
  { day: "Domingo", time: "12h – 17h", closed: false },
  { day: "Segunda", time: "Fechado", closed: true },
];

export function Info() {
  return (
    <section id="contato" className="overflow-hidden bg-background">
      {/* Two-column split */}
      <div className="flex flex-col md:flex-row" style={{ height: "600px" }}>
        {/* Left: Map — 55% */}
        <div
          style={{ flex: "0 0 55%", position: "relative", overflow: "hidden" }}
        >
          <iframe
            src="https://maps.google.com/maps?q=Av.+Nazaré+2190+Belém+PA&z=15&output=embed"
            width="100%"
            height="100%"
            style={{
              border: "none",
              display: "block",
              filter: "grayscale(15%)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do Celeste Restaurante"
          />
        </div>

        {/* Right: Info panel — 45% */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            flex: "0 0 45%",
            background: "var(--color-brand-dark)",
            padding: "4rem 3.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "2rem",
            overflowY: "auto",
          }}
        >
          {/* Title */}
          <motion.h2
            {...rise(0.12)}
            style={{
              fontFamily: "var(--font-display)",
              color: "white",
              fontWeight: 300,
              lineHeight: 1.1,
              fontSize: "clamp(2rem, 2.8vw, 2.8rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Onde nos{" "}
            <em
              style={{ fontStyle: "italic", color: "var(--color-accent-lt)" }}
            >
              encontrar
            </em>
          </motion.h2>

          {/* Address */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-condensed)",
                fontSize: "0.55rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-accent-lt)",
                marginBottom: 8,
                opacity: 0.7,
              }}
            >
              Endereço
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.9,
                fontWeight: 300,
              }}
            >
              Av. Nazaré, 2190
              <br />
              Nazaré, Belém — PA
              <br />
              CEP 66035-170
            </p>
          </div>

          {/* Hours */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-condensed)",
                fontSize: "0.55rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-accent-lt)",
                marginBottom: 10,
                opacity: 0.7,
              }}
            >
              Horário
            </p>
            <div className="flex flex-col">
              {HOURS.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between items-center py-3"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-condensed)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    {h.day}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.82rem",
                      fontWeight: 400,
                      color: h.closed
                        ? "rgba(255,255,255,0.25)"
                        : "rgba(255,255,255,0.85)",
                    }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
