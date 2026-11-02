import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#colors", label: "Colours" },
  { href: "#heritage", label: "Heritage" },
  { href: "#models", label: "Models" },
  { href: "#details", label: "Design" },
  { href: "#specs", label: "Specs" },
  { href: "#lifestyle", label: "Lifestyle" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/85 py-3 text-foreground backdrop-blur-md shadow-soft" : "py-6 text-charcoal-foreground"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="font-display text-2xl italic tracking-tight">
          Vespa
        </a>
        <ul className="hidden gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="eyebrow group relative opacity-80 transition-opacity hover:opacity-100">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a href="#cta" className="eyebrow hidden border border-current px-5 py-2.5 transition-colors hover:bg-accent hover:border-accent hover:text-accent-foreground lg:inline-block">
          Find a dealer
        </a>
        <button aria-label="Open menu" className="lg:hidden" onClick={() => setOpen(true)}>
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-charcoal px-6 py-6 text-charcoal-foreground"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl italic">Vespa</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="mt-16 space-y-6">
              {LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
