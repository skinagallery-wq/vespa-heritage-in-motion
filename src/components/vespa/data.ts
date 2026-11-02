import cream from "@/assets/vespa-cream.jpg";
import green from "@/assets/vespa-green.jpg";
import red from "@/assets/vespa-red.jpg";
import black from "@/assets/vespa-black.jpg";
import blue from "@/assets/vespa-blue.jpg";
import yellow from "@/assets/vespa-yellow.jpg";
import white from "@/assets/vespa-white.jpg";

export type ScooterColor = {
  id: string;
  name: string;
  italian: string;
  swatch: string; // product paint chip, shown only as the swatch
  image: string;
  description: string;
};

export const COLORS: ScooterColor[] = [
  { id: "cream", name: "Classic Cream", italian: "Beige Avvolgente", swatch: "oklch(0.92 0.03 85)", image: cream, description: "The original. A soft ivory finish inspired by the very first Vespa that left Pontedera in 1946." },
  { id: "green", name: "Racing Green", italian: "Verde Corsa", swatch: "oklch(0.42 0.11 155)", image: green, description: "Deep and lacquered, a nod to the grand touring cars of the Italian Riviera." },
  { id: "red", name: "Italian Red", italian: "Rosso Dragon", swatch: "oklch(0.55 0.21 28)", image: red, description: "Passionate and unmistakable. The colour of espresso cups, Roman awnings and summer evenings." },
  { id: "black", name: "Midnight Black", italian: "Nero Convinto", swatch: "oklch(0.18 0.005 60)", image: black, description: "Pure gloss over every curve. Understated by day, magnetic under city lights." },
  { id: "blue", name: "Sky Blue", italian: "Azzurro Cielo", swatch: "oklch(0.8 0.08 230)", image: blue, description: "A pastel azure borrowed from the skies over the Amalfi coast in late May." },
  { id: "yellow", name: "Pastel Yellow", italian: "Giallo Limone", swatch: "oklch(0.92 0.09 95)", image: yellow, description: "Sunlit and playful, like lemon groves on the cliffs of Sorrento." },
  { id: "white", name: "Pearl White", italian: "Bianco Perla", swatch: "oklch(0.98 0.005 260)", image: white, description: "A luminous pearlescent coat that shifts subtly with every change of light." },
];

export type Model = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  engine: string;
  power: string;
  price: string;
};

export const MODELS: Model[] = [
  { id: "primavera", name: "Primavera", tagline: "The timeless everyday companion.", image: cream, engine: "125 cc", power: "11 hp", price: "from EUR 4,390" },
  { id: "sprint", name: "Sprint", tagline: "Sporty character, city agility.", image: red, engine: "150 cc", power: "13 hp", price: "from EUR 4,890" },
  { id: "gts", name: "GTS Super", tagline: "Grand touring, Italian style.", image: black, engine: "300 cc", power: "23.8 hp", price: "from EUR 6,990" },
  { id: "elettrica", name: "Elettrica", tagline: "Silent. Electric. Still Vespa.", image: blue, engine: "Electric", power: "4 kW", price: "from EUR 7,490" },
];
