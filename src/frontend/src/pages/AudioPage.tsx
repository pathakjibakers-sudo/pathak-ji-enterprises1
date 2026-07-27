import { Headphones, MessageCircle, Mic, Radio } from "lucide-react";
import { motion } from "motion/react";

interface AudioProduct {
  name: string;
  type: string;
  specs: string;
  price: string;
  highlight?: string;
}

const AIRDOPES: AudioProduct[] = [
  {
    name: "boAt Airdopes 181",
    type: "TWS Earbuds",
    specs: "6mm Drivers | IPX4 | 20H Battery | BT 5.3",
    price: "₹999",
    highlight: "Most Popular",
  },
  {
    name: "boAt Airdopes 141",
    type: "TWS Earbuds",
    specs: "8mm Drivers | IPX4 | 42H Total | BT 5.1",
    price: "₹1,299",
  },
  {
    name: "boAt Airdopes 191G",
    type: "Gaming TWS",
    specs: "Low Latency | 48H Battery | Beast™ Mode",
    price: "₹1,499",
    highlight: "Gaming",
  },
  {
    name: "boAt Airdopes 441 ANC",
    type: "ANC TWS",
    specs: "Active Noise Cancellation | 24H ANC Mode | BT 5.2",
    price: "₹2,999",
    highlight: "Premium",
  },
  {
    name: "boAt Airdopes 511v2",
    type: "TWS Earbuds",
    specs: "10mm Drivers | 500H Standby | BT 5.0",
    price: "₹1,799",
  },
  {
    name: "boAt Airdopes 621",
    type: "True Wireless",
    specs: "6mm Titanium Drivers | IPX5 | 40H Total",
    price: "₹1,599",
  },
  {
    name: "boAt Airdopes 131",
    type: "Budget TWS",
    specs: "8mm Drivers | IPX4 | 24H Battery | BT 5.0",
    price: "₹799",
  },
  {
    name: "boAt Airdopes 831",
    type: "Premium TWS",
    specs: "10mm Drivers | ANC | ASAP™ Charge | BT 5.2",
    price: "₹3,499",
    highlight: "Flagship",
  },
];

const NECKBANDS: AudioProduct[] = [
  {
    name: "boAt Rockerz 255 Pro+",
    type: "Neckband",
    specs: "10mm Drivers | 40H Battery | BT 5.0 | ASAP™ Charge",
    price: "₹1,299",
    highlight: "Bestseller",
  },
  {
    name: "boAt Rockerz 245v2",
    type: "Neckband",
    specs: "10mm Drivers | 8H Playtime | IPX5 | BT 5.0",
    price: "₹899",
  },
  {
    name: "boAt Rockerz 450",
    type: "Neckband",
    specs: "12mm Drivers | 15H Battery | BT 5.0 | IPX5",
    price: "₹1,499",
  },
  {
    name: "boAt Nirvana 751 ANC",
    type: "ANC Neckband",
    specs: "Active Noise Cancellation | 30H Battery | IPX5",
    price: "₹2,499",
    highlight: "Premium",
  },
  {
    name: "boAt Rockerz 330 Pro",
    type: "Neckband",
    specs: "10mm Drivers | 30H Battery | BT 5.0",
    price: "₹1,199",
  },
  {
    name: "boAt Rockerz 195",
    type: "Budget Neckband",
    specs: "10mm Drivers | IPX5 | 7H Playtime",
    price: "₹699",
  },
];

const EARPHONES: AudioProduct[] = [
  {
    name: "boAt BassHeads 242",
    type: "Wired Earphone",
    specs: "10mm Drivers | HD Sound | 1.2M Cable | Mic",
    price: "₹299",
  },
  {
    name: "boAt BassHeads 152",
    type: "Wired Earphone",
    specs: "10mm Drivers | Super Extra Bass | 1.2M Cable",
    price: "₹249",
    highlight: "Value Pick",
  },
  {
    name: "boAt BassHeads 225",
    type: "Wired Earphone",
    specs: "10mm Enhanced Bass | Mic | Universal Compatibility",
    price: "₹349",
  },
  {
    name: "boAt Nirvanaa 715 ANC",
    type: "ANC In-Ear",
    specs: "Active Noise Cancellation | 12mm Drivers | 30H Battery",
    price: "₹2,999",
    highlight: "Premium",
  },
  {
    name: "boAt BassHeads 100",
    type: "Budget Earphone",
    specs: "8mm Drivers | In-line Mic | 1.2M Braided Cable",
    price: "₹199",
  },
  {
    name: "boAt BassHeads 172",
    type: "Sport Earphone",
    specs: "10mm Drivers | IPX4 Sport | Over-ear Hook",
    price: "₹449",
  },
];

const SECTIONS = [
  {
    id: "airdopes",
    title: "boAt Airdopes",
    subtitle: "True Wireless Earbuds",
    icon: Headphones,
    description:
      "Immersive audio experiences with True Wireless Stereo technology. From everyday earbuds to premium ANC models.",
    products: AIRDOPES,
    ocid: "audio.airdopes.section",
  },
  {
    id: "neckbands",
    title: "Neckbands",
    subtitle: "Wireless Neckband Earphones",
    icon: Radio,
    description:
      "Secure fit and long battery life for active lifestyles. Crystal-clear calls and deep bass performance.",
    products: NECKBANDS,
    ocid: "audio.neckbands.section",
  },
  {
    id: "earphones",
    title: "Earphones",
    subtitle: "Premium Wired Audio",
    icon: Mic,
    description:
      "Reliable wired audio with exceptional sound quality. Professional-grade earphones for music lovers.",
    products: EARPHONES,
    ocid: "audio.earphones.section",
  },
];

function AudioCard({
  product,
  index,
  sectionIdx,
}: { product: AudioProduct; index: number; sectionIdx: number }) {
  const enquireUrl = `https://wa.me/919876543210?text=Hello%20PJE%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}`;

  return (
    <motion.div
      data-ocid={`audio.product.card.${sectionIdx * 10 + index + 1}`}
      className="bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow flex flex-col gap-3"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: (index % 4) * 0.07 }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="section-overline text-[0.6rem] mb-1">{product.type}</p>
          <h3 className="font-display font-bold text-foreground text-base leading-tight">
            {product.name}
          </h3>
        </div>
        {product.highlight && (
          <span className="shrink-0 font-mono-id text-[0.6rem] px-2 py-0.5 rounded bg-gold/15 border border-gold/25 text-gold whitespace-nowrap">
            {product.highlight}
          </span>
        )}
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed flex-1">
        {product.specs}
      </p>

      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="font-display font-bold text-gold text-lg">
          {product.price}
        </span>
        <a
          href={enquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`audio.enquire.button.${sectionIdx * 10 + index + 1}`}
          className="flex items-center gap-1.5 btn-gold-outline text-xs px-3 py-2 rounded-lg font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Enquire
        </a>
      </div>
    </motion.div>
  );
}

export function AudioPage() {
  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-audio-hero.dim_800x500.jpg"
            alt="Audio Products"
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
            <div className="section-overline mb-3">Audio Collection</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              Premium <span className="text-gold-gradient">Audio by boAt</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl">
              India's #1 audio brand. Airdopes, neckbands, and earphones —
              crafted for those who live by music.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Audio Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-20">
        {SECTIONS.map((section, sIdx) => (
          <section key={section.id} data-ocid={section.ocid}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 mb-8"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/12 border border-gold/20 flex items-center justify-center shrink-0">
                <section.icon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="section-overline mb-0.5">
                  {section.subtitle}
                </div>
                <h2 className="font-display text-2xl font-black text-foreground">
                  {section.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1 max-w-xl">
                  {section.description}
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {section.products.map((product, idx) => (
                <AudioCard
                  key={product.name}
                  product={product}
                  index={idx}
                  sectionIdx={sIdx}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
