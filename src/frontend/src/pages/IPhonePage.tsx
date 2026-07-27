import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface IPhoneModel {
  name: string;
  series: string;
  storage: string[];
  color: string;
  price: string;
}

const IPHONE_SERIES: { label: string; models: IPhoneModel[] }[] = [
  {
    label: "iPhone 6 Series",
    models: [
      {
        name: "iPhone 6",
        series: "6",
        storage: ["16GB", "32GB", "64GB", "128GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹8,500 onwards",
      },
      {
        name: "iPhone 6 Plus",
        series: "6",
        storage: ["16GB", "64GB", "128GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹10,500 onwards",
      },
      {
        name: "iPhone 6S",
        series: "6S",
        storage: ["16GB", "32GB", "64GB", "128GB"],
        color: "Space Gray / Silver / Gold / Rose Gold",
        price: "₹11,000 onwards",
      },
      {
        name: "iPhone 6S Plus",
        series: "6S",
        storage: ["16GB", "64GB", "128GB"],
        color: "Space Gray / Silver / Gold / Rose Gold",
        price: "₹13,500 onwards",
      },
    ],
  },
  {
    label: "iPhone 7 Series",
    models: [
      {
        name: "iPhone 7",
        series: "7",
        storage: ["32GB", "128GB", "256GB"],
        color: "Black / Silver / Gold / Rose Gold / Jet Black",
        price: "₹14,000 onwards",
      },
      {
        name: "iPhone 7 Plus",
        series: "7",
        storage: ["32GB", "128GB", "256GB"],
        color: "Black / Silver / Gold / Rose Gold / Jet Black",
        price: "₹17,500 onwards",
      },
    ],
  },
  {
    label: "iPhone 8 Series",
    models: [
      {
        name: "iPhone 8",
        series: "8",
        storage: ["64GB", "128GB", "256GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹19,000 onwards",
      },
      {
        name: "iPhone 8 Plus",
        series: "8",
        storage: ["64GB", "128GB", "256GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹24,000 onwards",
      },
    ],
  },
  {
    label: "iPhone X Series",
    models: [
      {
        name: "iPhone X",
        series: "X",
        storage: ["64GB", "256GB"],
        color: "Space Gray / Silver",
        price: "₹28,000 onwards",
      },
      {
        name: "iPhone XR",
        series: "X",
        storage: ["64GB", "128GB", "256GB"],
        color: "Black / White / Blue / Yellow / Coral / Red",
        price: "₹26,000 onwards",
      },
      {
        name: "iPhone XS",
        series: "X",
        storage: ["64GB", "256GB", "512GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹35,000 onwards",
      },
      {
        name: "iPhone XS Max",
        series: "X",
        storage: ["64GB", "256GB", "512GB"],
        color: "Space Gray / Silver / Gold",
        price: "₹40,000 onwards",
      },
    ],
  },
  {
    label: "iPhone 11 Series",
    models: [
      {
        name: "iPhone 11",
        series: "11",
        storage: ["64GB", "128GB", "256GB"],
        color: "Black / White / Green / Yellow / Purple / Red",
        price: "₹34,000 onwards",
      },
      {
        name: "iPhone 11 Pro",
        series: "11",
        storage: ["64GB", "256GB", "512GB"],
        color: "Space Gray / Silver / Gold / Midnight Green",
        price: "₹44,000 onwards",
      },
      {
        name: "iPhone 11 Pro Max",
        series: "11",
        storage: ["64GB", "256GB", "512GB"],
        color: "Space Gray / Silver / Gold / Midnight Green",
        price: "₹52,000 onwards",
      },
    ],
  },
  {
    label: "iPhone 12 Series",
    models: [
      {
        name: "iPhone 12 Mini",
        series: "12",
        storage: ["64GB", "128GB", "256GB"],
        color: "Black / White / Blue / Green / Red / Purple",
        price: "₹36,000 onwards",
      },
      {
        name: "iPhone 12",
        series: "12",
        storage: ["64GB", "128GB", "256GB"],
        color: "Black / White / Blue / Green / Red / Purple",
        price: "₹44,000 onwards",
      },
      {
        name: "iPhone 12 Pro",
        series: "12",
        storage: ["128GB", "256GB", "512GB"],
        color: "Pacific Blue / Silver / Gold / Graphite",
        price: "₹62,000 onwards",
      },
      {
        name: "iPhone 12 Pro Max",
        series: "12",
        storage: ["128GB", "256GB", "512GB"],
        color: "Pacific Blue / Silver / Gold / Graphite",
        price: "₹74,000 onwards",
      },
    ],
  },
  {
    label: "iPhone 13 Series",
    models: [
      {
        name: "iPhone 13 Mini",
        series: "13",
        storage: ["128GB", "256GB", "512GB"],
        color: "Midnight / Starlight / Blue / Pink / Green / Red",
        price: "₹44,000 onwards",
      },
      {
        name: "iPhone 13",
        series: "13",
        storage: ["128GB", "256GB", "512GB"],
        color: "Midnight / Starlight / Blue / Pink / Green / Red",
        price: "₹54,000 onwards",
      },
      {
        name: "iPhone 13 Pro",
        series: "13",
        storage: ["128GB", "256GB", "512GB / 1TB"],
        color: "Sierra Blue / Silver / Gold / Graphite / Alpine Green",
        price: "₹74,000 onwards",
      },
      {
        name: "iPhone 13 Pro Max",
        series: "13",
        storage: ["128GB", "256GB", "512GB / 1TB"],
        color: "Sierra Blue / Silver / Gold / Graphite / Alpine Green",
        price: "₹88,000 onwards",
      },
    ],
  },
  {
    label: "iPhone 14 Series",
    models: [
      {
        name: "iPhone 14",
        series: "14",
        storage: ["128GB", "256GB", "512GB"],
        color: "Midnight / Starlight / Blue / Purple / Yellow / Red",
        price: "₹62,000 onwards",
      },
      {
        name: "iPhone 14 Plus",
        series: "14",
        storage: ["128GB", "256GB", "512GB"],
        color: "Midnight / Starlight / Blue / Purple / Yellow / Red",
        price: "₹74,000 onwards",
      },
      {
        name: "iPhone 14 Pro",
        series: "14",
        storage: ["128GB", "256GB", "512GB / 1TB"],
        color: "Space Black / Silver / Gold / Deep Purple",
        price: "₹1,02,000 onwards",
      },
      {
        name: "iPhone 14 Pro Max",
        series: "14",
        storage: ["128GB", "256GB", "512GB / 1TB"],
        color: "Space Black / Silver / Gold / Deep Purple",
        price: "₹1,15,000 onwards",
      },
    ],
  },
  {
    label: "iPhone 15 Series",
    models: [
      {
        name: "iPhone 15",
        series: "15",
        storage: ["128GB", "256GB", "512GB"],
        color: "Black / Blue / Green / Yellow / Pink",
        price: "₹72,000 onwards",
      },
      {
        name: "iPhone 15 Plus",
        series: "15",
        storage: ["128GB", "256GB", "512GB"],
        color: "Black / Blue / Green / Yellow / Pink",
        price: "₹84,000 onwards",
      },
      {
        name: "iPhone 15 Pro",
        series: "15",
        storage: ["128GB", "256GB", "512GB / 1TB"],
        color:
          "Black Titanium / White Titanium / Blue Titanium / Natural Titanium",
        price: "₹1,12,000 onwards",
      },
      {
        name: "iPhone 15 Pro Max",
        series: "15",
        storage: ["256GB", "512GB / 1TB"],
        color:
          "Black Titanium / White Titanium / Blue Titanium / Natural Titanium",
        price: "₹1,34,000 onwards",
      },
    ],
  },
];

function IPhoneCard({ model, index }: { model: IPhoneModel; index: number }) {
  const enquireUrl = `https://wa.me/919876543210?text=Hello%20PJE%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(model.name)}`;

  return (
    <motion.div
      data-ocid={`iphones.product.card.${index + 1}`}
      className="bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow flex flex-col gap-3"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
    >
      {/* Apple logo placeholder */}
      <div className="w-10 h-10 rounded-lg bg-gold/8 border border-gold/15 flex items-center justify-center mb-1">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 text-gold/80"
          aria-label="Apple"
          role="img"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
      </div>

      <div>
        <h3 className="font-display font-bold text-foreground text-lg leading-tight">
          {model.name}
        </h3>
        <p className="text-gold text-sm font-semibold mt-0.5">{model.price}</p>
      </div>

      <div>
        <p className="section-overline text-[0.6rem] mb-1.5">Storage Options</p>
        <div className="flex flex-wrap gap-1.5">
          {model.storage.map((s) => (
            <span
              key={s}
              className="font-mono-id text-[0.65rem] px-2 py-0.5 rounded bg-gold/8 border border-gold/15 text-gold/80"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed flex-1">
        <span className="text-muted-foreground/60">Colors: </span>
        {model.color}
      </p>

      <a
        href={enquireUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid={`iphones.enquire.button.${index + 1}`}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-semibold btn-gold-outline"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        Enquire on WhatsApp
      </a>
    </motion.div>
  );
}

export function IPhonePage() {
  const [expandedSeries, setExpandedSeries] = useState<string[]>([
    "iPhone 15 Series",
  ]);

  const toggleSeries = (label: string) => {
    setExpandedSeries((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
  };

  const totalModels = IPHONE_SERIES.reduce(
    (acc, s) => acc + s.models.length,
    0,
  );

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-iphones-hero.dim_800x500.jpg"
            alt="iPhones"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 to-obsidian" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-overline mb-3">Apple Collection</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              iPhone <span className="text-gold-gradient">6 – 15 Series</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl mb-6">
              Complete iPhone lineup from 6 to 15 Pro Max. Authentic devices,
              manufacturer warranty, all storage variants available.
            </p>
            <div className="inline-flex items-center gap-3 bg-obsidian-card border border-gold/15 rounded-lg px-4 py-2">
              <span className="stat-number text-2xl">{totalModels}+</span>
              <span className="text-sm text-muted-foreground">
                iPhone Models Available
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Series Accordion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-4">
          {IPHONE_SERIES.map((series) => {
            const isOpen = expandedSeries.includes(series.label);
            return (
              <div
                key={series.label}
                className="border border-gold/12 rounded-xl overflow-hidden bg-obsidian-card"
              >
                <button
                  type="button"
                  onClick={() => toggleSeries(series.label)}
                  data-ocid="iphones.series.toggle"
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gold/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <h2 className="font-display font-bold text-foreground text-lg">
                      {series.label}
                    </h2>
                    <span className="font-mono-id text-xs text-muted-foreground bg-gold/8 border border-gold/12 px-2 py-0.5 rounded">
                      {series.models.length} models
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 border-t border-gold/8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                      {series.models.map((model, idx) => (
                        <IPhoneCard
                          key={model.name}
                          model={model}
                          index={idx}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
