import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COLORS } from "./data";
import { Reveal } from "./Reveal";

export function ColorSelector() {
  const [active, setActive] = useState(COLORS[0]!);
  const idx = COLORS.findIndex((c) => c.id === active.id);

  return (
    <section id="colors" className="relative overflow-hidden bg-card py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">Colori Vespa</p>
            <h2 className="mt-4 text-5xl leading-[1.05] md:text-7xl">
              Discover <em>your</em> colour.
            </h2>
          </div>
          <p className="eyebrow text-muted-foreground">
            {String(idx + 1).padStart(2, "0")} / {String(COLORS.length).padStart(2, "0")}
          </p>
        </Reveal>

        <div className="relative mx-auto mt-10 aspect-[3/2] w-full max-w-5xl">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={active.id}
              src={active.image}
              alt={`Vespa Primavera in ${active.name}`}
              width={1536}
              height={1024}
              className="absolute inset-0 h-full w-full object-contain mix-blend-multiply"
              initial={{ opacity: 0, x: 60, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -60, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </div>

        <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <p className="eyebrow text-muted-foreground">{active.italian}</p>
              <h3 className="mt-3 text-4xl md:text-5xl">{active.name}</h3>
              <p className="mx-auto mt-4 max-w-md text-muted-foreground">{active.description}</p>
            </motion.div>
          </AnimatePresence>

          <div role="radiogroup" aria-label="Scooter colour" className="mt-10 flex flex-wrap justify-center gap-4 md:gap-5">
            {COLORS.map((c) => {
              const selected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  role="radio"
                  aria-checked={selected}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => setActive(c)}
                  className="relative grid h-14 w-14 place-items-center rounded-full transition-transform duration-300 hover:scale-110"
                >
                  {selected && (
                    <motion.span layoutId="swatch-ring" className="absolute inset-0 rounded-full border border-foreground" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  <span
                    className="h-10 w-10 rounded-full border border-border shadow-soft"
                    style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in oklch, ${c.swatch} 60%, white), ${c.swatch} 60%)` }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
