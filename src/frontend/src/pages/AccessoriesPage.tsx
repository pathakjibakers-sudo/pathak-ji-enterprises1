import { MessageCircle, Phone, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

interface Accessory {
  name: string;
  specs: string;
  price: string;
  compatible?: string;
  highlight?: string;
}

const CHARGERS: Accessory[] = [
  {
    name: "20W USB-C Fast Charger",
    specs: "PD 20W | Universal | Type-C Output",
    price: "₹499",
    compatible: "iPhone 11–15, Samsung, Oppo",
    highlight: "Universal",
  },
  {
    name: "33W Dual Port Charger",
    specs: "33W | USB-A + USB-C | LED Indicator",
    price: "₹649",
    compatible: "All Smartphones",
  },
  {
    name: "65W GaN Charger",
    specs: "65W GaN | 3-Port (2×USB-C + USB-A) | Compact",
    price: "₹1,299",
    compatible: "Laptops + Phones",
    highlight: "GaN Pro",
  },
  {
    name: "18W Apple MFi Cable Combo",
    specs: "Lightning to USB-C | 1M | Braided | MFi Certified",
    price: "₹799",
    compatible: "iPhone 5–14",
  },
  {
    name: "44W Oppo VOOC Charger",
    specs: "44W VOOC Flash Charge | Type-C | Oppo/OnePlus",
    price: "₹899",
    compatible: "Oppo, OnePlus",
  },
  {
    name: "67W Xiaomi Turbo Charger",
    specs: "67W | USB-C | 100V-240V | Mini Size",
    price: "₹999",
    compatible: "Redmi, Poco, Mi",
    highlight: "Xiaomi Official",
  },
  {
    name: "10000mAh Power Bank",
    specs: "10000mAh | 22.5W | Dual Output | LED Display",
    price: "₹1,199",
  },
  {
    name: "15W Qi Wireless Charger Pad",
    specs: "15W Qi Wireless | LED Ring | Non-Slip Base",
    price: "₹699",
    compatible: "iPhone 8+, Samsung S6+",
  },
];

const GLASS_COVERS: Accessory[] = [
  {
    name: "iPhone 15 Pro Max Tempered Glass",
    specs: "9H Hardness | Anti-Fingerprint | Full Coverage | 0.33mm",
    price: "₹199",
    compatible: "iPhone 15 Pro Max",
    highlight: "Full Cover",
  },
  {
    name: "Samsung Galaxy S24 Glass",
    specs: "9H Hardness | Full Glue | Anti-Scratch",
    price: "₹179",
    compatible: "Samsung S24 Series",
  },
  {
    name: "Universal Curved Glass Pack",
    specs: "Pack of 2 | 9H | Compatible with 6.5–6.7 inch phones",
    price: "₹299",
  },
  {
    name: "iPhone 13/14 Privacy Glass",
    specs: "Anti-Spy | 9H Hardness | Full Coverage Privacy Filter",
    price: "₹349",
    compatible: "iPhone 13/14",
    highlight: "Anti-Spy",
  },
  {
    name: "Matte Finish Anti-Glare Glass",
    specs: "Anti-Glare | 9H | 0.3mm | Case Friendly",
    price: "₹249",
  },
  {
    name: "Camera Lens Protector Set",
    specs: "Tempered Glass | Aluminum Ring | Fits All iPhones 12–15",
    price: "₹199",
    compatible: "iPhone 12–15",
  },
  {
    name: "Xiaomi Screen Protector Pack",
    specs: "Pack of 3 | 9H | Full Glue | For Redmi Note Series",
    price: "₹149",
    compatible: "Redmi Note Series",
  },
  {
    name: "Anti-Blue Light Glass",
    specs: 'Blue Light Filter | 9H | Eye Protection | Universal 6.5"',
    price: "₹279",
    highlight: "Eye Protection",
  },
];

const KEYPAD_PHONES: Accessory[] = [
  {
    name: "Jio Phone F321S",
    specs: '2.4" Display | KaiOS | 4G VoLTE | 2000mAh',
    price: "₹1,299",
    highlight: "4G Enabled",
  },
  {
    name: "Itel it5631",
    specs: '2.4" Display | Dual SIM | 1000mAh | FM Radio',
    price: "₹799",
  },
  {
    name: "Samsung Guru Music 2",
    specs: '2.4" | Dual SIM | FM Radio | 1000mAh | Torch',
    price: "₹1,599",
    highlight: "Samsung",
  },
  {
    name: "Nokia 130 2G Feature Phone",
    specs: '1.8" Display | Single SIM | FM Radio | Long Battery',
    price: "₹1,099",
  },
  {
    name: "Lava A3 4G VoLTE",
    specs: '2.4" | 4G VoLTE | WhatsApp | 2000mAh | Dual SIM',
    price: "₹1,499",
  },
  {
    name: "Tecno T401 Feature Phone",
    specs: '2.4" | Dual SIM | 2000mAh | Torch | FM Radio',
    price: "₹699",
  },
];

const SECTIONS = [
  {
    id: "chargers",
    title: "Chargers & Cables",
    subtitle: "All Brand Compatibility",
    icon: Zap,
    description:
      "Fast chargers, cables, and power banks for every device. Universal compatibility guaranteed.",
    products: CHARGERS,
    ocid: "accessories.chargers.section",
  },
  {
    id: "glass",
    title: "Glass Covers",
    subtitle: "Screen Protection",
    icon: Shield,
    description:
      "Military-grade tempered glass protection for all popular smartphones. 9H hardness rating.",
    products: GLASS_COVERS,
    ocid: "accessories.glass.section",
  },
  {
    id: "keypad",
    title: "Keypad Phones",
    subtitle: "Feature Phones",
    icon: Phone,
    description:
      "Reliable feature phones for second SIM use, gifting, or basic calling needs.",
    products: KEYPAD_PHONES,
    ocid: "accessories.keypad.section",
  },
];

function AccessoryCard({
  product,
  index,
  sectionIdx,
}: { product: Accessory; index: number; sectionIdx: number }) {
  const enquireUrl = `https://wa.me/919876543210?text=Hello%20PJE%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}`;

  return (
    <motion.div
      data-ocid={`accessories.product.card.${sectionIdx * 10 + index + 1}`}
      className="bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow flex flex-col gap-3"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: (index % 4) * 0.07 }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display font-bold text-foreground text-sm leading-snug">
          {product.name}
        </h3>
        {product.highlight && (
          <span className="shrink-0 font-mono-id text-[0.6rem] px-2 py-0.5 rounded bg-gold/15 border border-gold/25 text-gold whitespace-nowrap">
            {product.highlight}
          </span>
        )}
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed flex-1">
        {product.specs}
      </p>

      {product.compatible && (
        <p className="text-xs text-muted-foreground/60">
          <span className="text-muted-foreground/40">Compatible: </span>
          {product.compatible}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="font-display font-bold text-gold text-lg">
          {product.price}
        </span>
        <a
          href={enquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`accessories.enquire.button.${sectionIdx * 10 + index + 1}`}
          className="flex items-center gap-1.5 btn-gold-outline text-xs px-3 py-2 rounded-lg font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Enquire
        </a>
      </div>
    </motion.div>
  );
}

export function AccessoriesPage() {
  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-accessories-hero.dim_800x500.jpg"
            alt="Accessories"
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
            <div className="section-overline mb-3">Accessories Collection</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              Complete Your{" "}
              <span className="text-gold-gradient">Ecosystem</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl">
              Chargers, screen protectors, and feature phones. Everything you
              need to protect and power your devices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Accessory Sections */}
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
                <AccessoryCard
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
