import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Gauge, Fuel, Weight, Ruler } from "lucide-react";

import hero from "@/assets/hero.jpg";
import icon from "@/assets/icon.jpg";
import heritage from "@/assets/heritage.jpg";
import headlight from "@/assets/detail-headlight.jpg";
import handlebar from "@/assets/detail-handlebar.jpg";
import seat from "@/assets/detail-seat.jpg";
import wheel from "@/assets/detail-wheel.jpg";
import chrome from "@/assets/detail-chrome.jpg";
import coast from "@/assets/life-coast.jpg";
import city from "@/assets/life-city.jpg";

import { Nav } from "@/components/vespa/Nav";
import { ColorSelector } from "@/components/vespa/ColorSelector";
import { ModelSelector } from "@/components/vespa/ModelSelector";
import { Reveal, ImageReveal, Counter } from "@/components/vespa/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vespa — Life is better on a Vespa" },
      { name: "description", content: "Discover the iconic Italian scooter. Explore models, choose your colour and find the Vespa made for your way of life." },
      { property: "og:title", content: "Vespa — Life is better on a Vespa" },
      { property: "og:description", content: "Not just a ride. A way of life. Explore models and colours of the iconic Italian scooter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const words = "Life is better on a Vespa.".split(" ");

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal">
      <motion.img
        src={hero}
        alt="Cream Vespa parked on a cobblestone street near the Colosseum at sunset"
        width={1920}
        height={1088}
        style={{ y }}
        className="absolute inset-0 h-[115%] w-full object-cover object-[70%_center]"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/30 to-transparent" />
      <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 md:px-10 md:pb-32">
        <motion.p className="eyebrow text-charcoal-foreground/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}>
          Since 1946 — Pontedera, Italia
        </motion.p>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] text-charcoal-foreground sm:text-7xl md:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
              <motion.span className={`inline-block ${w === "Vespa." ? "italic" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.5 + i * 0.09, duration: 1.1, ease }}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-6 max-w-md text-lg text-charcoal-foreground/85" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9 }}>
          Not just a ride. A way of life.
        </motion.p>
        <motion.div className="mt-10 flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9 }}>
          <a href="#models" className="eyebrow group inline-flex items-center gap-3 bg-charcoal-foreground px-7 py-4 text-charcoal transition-colors hover:bg-accent hover:text-accent-foreground">
            Explore Models <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#colors" className="eyebrow inline-flex items-center border border-charcoal-foreground/60 px-7 py-4 text-charcoal-foreground transition-colors hover:border-charcoal-foreground hover:bg-charcoal-foreground/10">
            Discover Your Color
          </a>
        </motion.div>
      </motion.div>
      <motion.a href="#icon" aria-label="Scroll down" className="absolute bottom-8 right-6 z-10 text-charcoal-foreground/70 md:right-10" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

function Icon() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-25%"]);
  return (
    <section id="icon" ref={ref} className="relative overflow-hidden bg-charcoal py-28 text-charcoal-foreground md:py-40">
      <motion.p style={{ x }} aria-hidden className="pointer-events-none whitespace-nowrap font-display text-[22vw] italic leading-none text-charcoal-foreground/[0.06]">
        L'Icona L'Icona
      </motion.p>
      <div className="relative -mt-[14vw] mx-auto max-w-7xl px-6 md:px-10">
        <div className="overflow-hidden">
          <motion.img style={{ scale }} src={icon} alt="Black classic Vespa in dramatic studio light" width={1920} height={1088} loading="lazy" className="w-full object-cover" />
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-accent">01 — The Icon</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-6xl">
              A silhouette the world <em>already knows.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="self-end">
            <p className="text-lg leading-relaxed text-charcoal-foreground/70">
              Pressed steel monocoque. A single sweeping line from shield to tail. For nearly eight decades the shape has barely changed — because it never needed to. Every Vespa is still built in Pontedera, Tuscany.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  const timeline = [
    ["1946", "Enrico Piaggio presents the first Vespa 98 in Rome."],
    ["1953", "Roman Holiday puts the Vespa on screens around the world."],
    ["1996", "The ET4 brings four-stroke refinement to a new generation."],
    ["2026", "Over 19 million made. Still crafted in Pontedera."],
  ];
  return (
    <section id="heritage" className="bg-background py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:px-10">
        <ImageReveal src={heritage} alt="Workers assembling Vespa scooters in the Pontedera factory, 1950s" width={1280} height={1600} className="aspect-[4/5]" />
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow text-accent">02 — Italian Heritage</p>
            <h2 className="mt-4 text-5xl leading-[1.05] md:text-6xl">
              Born from <em>ingenuity,</em> raised on la dolce vita.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              In post-war Italy, an aeronautical engineer imagined a vehicle that was elegant, simple and clean to ride. Its buzzing engine earned a name: Vespa — the wasp.
            </p>
          </Reveal>
          <ol className="mt-12 space-y-0">
            {timeline.map(([year, text], i) => (
              <Reveal key={year} delay={i * 0.1}>
                <li className="group flex gap-8 border-t border-border py-6 transition-colors hover:bg-card">
                  <span className="font-display text-3xl text-accent">{year}</span>
                  <span className="self-center text-muted-foreground transition-colors group-hover:text-foreground">{text}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Details() {
  const items = [
    { img: headlight, title: "Headlight", text: "Hand-polished chrome bezel framing a full-LED lamp." },
    { img: handlebar, title: "Handlebar", text: "Stitched leather grips and a die-cast steering head." },
    { img: seat, title: "Seat", text: "Saddle-stitched tan leather, shaped for two." },
    { img: wheel, title: "Wheels", text: "12-inch alloy rims with ABS disc braking." },
    { img: chrome, title: "Chrome", text: "The script badge, unchanged in spirit since 1946." },
  ];
  return (
    <section id="details" className="bg-card py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">04 — Design Details</p>
            <h2 className="mt-4 text-5xl md:text-7xl">Made by hand. <em>Felt by heart.</em></h2>
          </div>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08} className={i === 4 ? "col-span-2 md:col-span-1" : ""}>
              <figure className="group cursor-default">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={it.img} alt={`Vespa ${it.title.toLowerCase()} close-up`} width={1024} height={1280} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                </div>
                <figcaption className="mt-4">
                  <p className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-2xl">{it.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Specs() {
  const specs = [
    { icon: Gauge, label: "Top speed", value: 128, unit: "km/h", d: 0 },
    { icon: Fuel, label: "Consumption", value: 2.9, unit: "L / 100 km", d: 1 },
    { icon: Weight, label: "Dry weight", value: 158, unit: "kg", d: 0 },
    { icon: Ruler, label: "Seat height", value: 790, unit: "mm", d: 0 },
  ];
  return (
    <section id="specs" className="bg-charcoal py-28 text-charcoal-foreground md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-accent">05 — Specifications</p>
          <h2 className="mt-4 text-5xl md:text-7xl">GTS Super 300</h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-charcoal-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="h-full">
              <div className="group h-full bg-charcoal p-8 transition-colors duration-500 hover:bg-charcoal-foreground/[0.04] md:p-10">
                <s.icon className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} />
                <p className="mt-10 font-display text-6xl">
                  <Counter to={s.value} decimals={s.d} />
                </p>
                <p className="eyebrow mt-3 text-charcoal-foreground/60">{s.unit}</p>
                <p className="mt-6 border-t border-charcoal-foreground/10 pt-4 text-charcoal-foreground/80">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lifestyle() {
  return (
    <section id="lifestyle" className="bg-background py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-accent">06 — Lifestyle</p>
          <h2 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">From coastal roads to <em>city lights.</em></h2>
        </Reveal>
        <div className="mt-16 grid gap-5 md:grid-cols-12">
          <div className="md:col-span-8">
            <ImageReveal src={coast} alt="Red Vespa on the Amalfi coast road at sunset" width={1600} height={1072} className="aspect-[3/2]" />
            <p className="eyebrow mt-4 text-muted-foreground">Costiera Amalfitana</p>
          </div>
          <div className="md:col-span-4 md:mt-32">
            <ImageReveal src={city} alt="Black Vespa outside a Paris cafe in the evening" width={1280} height={1600} className="aspect-[4/5]" />
            <p className="eyebrow mt-4 text-muted-foreground">Paris, Rive Gauche</p>
          </div>
        </div>
        <Reveal className="mt-20">
          <blockquote className="mx-auto max-w-3xl text-center font-display text-3xl italic leading-snug md:text-4xl">
            "A Vespa doesn't take you somewhere. It takes you everywhere you wanted to be."
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-accent py-32 text-accent-foreground md:py-44">
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <Reveal>
          <p className="eyebrow text-accent-foreground/80">07 — Andiamo</p>
          <h2 className="mt-6 text-5xl leading-[1.02] md:text-8xl">
            Your Next Journey <em>Starts Here.</em>
          </h2>
          <a href="#models" className="eyebrow group mt-12 inline-flex items-center gap-3 bg-accent-foreground px-9 py-5 text-foreground transition-all hover:gap-5">
            Discover Your Vespa <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal py-14 text-charcoal-foreground/60">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center md:px-10">
        <span className="font-display text-3xl italic text-charcoal-foreground">Vespa</span>
        <p className="text-sm">Designed in Italy. Ridden everywhere. A concept experience.</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <Nav />
      <Hero />
      <Icon />
      <ColorSelector />
      <Heritage />
      <ModelSelector />
      <Details />
      <Specs />
      <Lifestyle />
      <FinalCTA />
      <Footer />
    </motion.main>
  );
}
