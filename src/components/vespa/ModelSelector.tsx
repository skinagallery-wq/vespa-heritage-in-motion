import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MODELS } from "./data";
import { Reveal } from "./Reveal";

export function ModelSelector() {
  const [active, setActive] = useState(MODELS[0]!);
  return (
    <section id="models" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-accent">03 — La Gamma</p>
          <h2 className="mt-4 text-5xl md:text-7xl">Choose your Vespa.</h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[280px_1fr]">
          <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-0">
            {MODELS.map((m, i) => {
              const sel = m.id === active.id;
              return (
                <li key={m.id} className="shrink-0">
                  <button
                    onClick={() => setActive(m)}
                    aria-pressed={sel}
                    className={`group flex w-full items-baseline gap-4 border-b border-border py-5 pr-6 text-left transition-colors ${sel ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-2xl md:text-3xl">{m.name}</span>
                    {sel && <motion.span layoutId="model-dot" className="ml-auto hidden h-2 w-2 rounded-full bg-accent lg:block" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative overflow-hidden bg-card p-6 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <motion.img
                  src={active.image}
                  alt={`Vespa ${active.name}`}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  className="mx-auto aspect-[3/2] w-full max-w-3xl object-contain mix-blend-multiply"
                  initial={{ scale: 0.94, x: 40 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="mt-6 flex flex-col justify-between gap-6 border-t border-border pt-6 md:flex-row md:items-end">
                  <div>
                    <h3 className="text-4xl">{active.name}</h3>
                    <p className="mt-2 text-muted-foreground">{active.tagline}</p>
                  </div>
                  <dl className="flex gap-10">
                    {[["Engine", active.engine], ["Power", active.power], ["Price", active.price]].map(([k, v]) => (
                      <div key={k}>
                        <dt className="eyebrow text-muted-foreground">{k}</dt>
                        <dd className="mt-1 font-display text-xl">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <a href="#cta" className="eyebrow group mt-8 inline-flex items-center gap-3 text-foreground">
                  Configure {active.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
