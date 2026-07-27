import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Phone {
  name: string;
  specs: string;
  price: string;
  highlight?: string;
}

const BRAND_DATA: Record<
  string,
  { description: string; color: string; phones: Phone[] }
> = {
  Vivo: {
    description:
      "Premium camera smartphones with stunning AMOLED displays and fast charging technology.",
    color: "0.60 0.18 220",
    phones: [
      {
        name: "Vivo V29 Pro 5G",
        specs: "50MP + 12MP | 4600mAh | 80W Fast Charge",
        price: "₹35,999",
        highlight: "Bestseller",
      },
      {
        name: "Vivo V27 5G",
        specs: "50MP OIS | 4600mAh | 44W Charge",
        price: "₹27,999",
      },
      {
        name: "Vivo T2 5G",
        specs: "64MP Camera | 5000mAh | 44W",
        price: "₹18,999",
      },
      {
        name: "Vivo Y100 5G",
        specs: "50MP | 4500mAh | 44W Charge",
        price: "₹22,999",
      },
      {
        name: "Vivo Y56 5G",
        specs: "50MP | 5000mAh | 44W Charge",
        price: "₹16,999",
      },
      { name: "Vivo Y36 5G", specs: "50MP | 5000mAh | 44W", price: "₹15,999" },
      {
        name: "Vivo Y27s",
        specs: "50MP | 6000mAh | 15W Charge",
        price: "₹12,999",
      },
      {
        name: "Vivo T1 Pro 5G",
        specs: "64MP | 4700mAh | 66W Flash Charge",
        price: "₹20,999",
      },
    ],
  },
  Oppo: {
    description:
      "Stylish design meets cutting-edge camera technology with VOOC fast charging.",
    color: "0.60 0.18 25",
    phones: [
      {
        name: "Oppo Reno 11 Pro 5G",
        specs: "50MP + 32MP | 4600mAh | 80W SUPERVOOC",
        price: "₹39,999",
        highlight: "New Launch",
      },
      {
        name: "Oppo Reno 11 5G",
        specs: "50MP | 4600mAh | 67W SUPERVOOC",
        price: "₹29,999",
      },
      {
        name: "Oppo F25 Pro 5G",
        specs: "64MP | 5000mAh | 67W",
        price: "₹26,999",
      },
      {
        name: "Oppo A79 5G",
        specs: "50MP | 5000mAh | 33W SUPERVOOC",
        price: "₹21,999",
      },
      { name: "Oppo A78 5G", specs: "50MP | 5000mAh | 33W", price: "₹18,999" },
      {
        name: "Oppo A58 5G",
        specs: "50MP | 5000mAh | 33W Charge",
        price: "₹14,999",
      },
      { name: "Oppo A38", specs: "50MP | 5000mAh | 33W", price: "₹12,499" },
      {
        name: "Oppo Find X6 Pro",
        specs: "50MP Hasselblad | 5000mAh | 100W",
        price: "₹74,999",
        highlight: "Flagship",
      },
    ],
  },
  Realme: {
    description:
      "Dare to leap with performance-focused smartphones delivering flagship specs at mid-range prices.",
    color: "0.65 0.18 140",
    phones: [
      {
        name: "Realme 12 Pro+ 5G",
        specs: "50MP Periscope | 5000mAh | 67W SUPERVOOC",
        price: "₹29,999",
        highlight: "Bestseller",
      },
      {
        name: "Realme 12 Pro 5G",
        specs: "50MP | 5000mAh | 67W Charge",
        price: "₹24,999",
      },
      {
        name: "Realme Narzo 60 Pro 5G",
        specs: "100MP | 5000mAh | 67W",
        price: "₹19,999",
      },
      {
        name: "Realme GT 5 Pro",
        specs: "50MP Periscope | 5400mAh | 240W",
        price: "₹54,999",
        highlight: "Flagship",
      },
      {
        name: "Realme 11 5G",
        specs: "108MP | 5000mAh | 67W",
        price: "₹18,999",
      },
      {
        name: "Realme C67 4G",
        specs: "108MP | 5000mAh | 33W",
        price: "₹12,999",
      },
      {
        name: "Realme C55 4G",
        specs: "64MP | 5000mAh | 33W",
        price: "₹11,499",
      },
      {
        name: "Realme P1 5G",
        specs: "50MP | 5000mAh | 45W SUPERVOOC",
        price: "₹17,999",
      },
    ],
  },
  Redmi: {
    description:
      "Xiaomi's value champion brand delivering incredible features at competitive pricing.",
    color: "0.60 0.22 27",
    phones: [
      {
        name: "Redmi Note 13 Pro+ 5G",
        specs: "200MP | 5000mAh | 120W HyperCharge",
        price: "₹31,999",
        highlight: "Top Pick",
      },
      {
        name: "Redmi Note 13 Pro 5G",
        specs: "200MP | 5100mAh | 67W Turbo",
        price: "₹24,999",
      },
      {
        name: "Redmi Note 13 5G",
        specs: "108MP | 5000mAh | 33W",
        price: "₹17,999",
      },
      { name: "Redmi 13C 5G", specs: "50MP | 5000mAh | 18W", price: "₹10,999" },
      {
        name: "Redmi K70 5G",
        specs: "50MP | 5500mAh | 120W HyperCharge",
        price: "₹41,999",
        highlight: "Flagship",
      },
      { name: "Redmi 12 5G", specs: "50MP | 5000mAh | 18W", price: "₹11,999" },
      { name: "Redmi A3", specs: "8MP | 5000mAh | 10W", price: "₹7,499" },
      {
        name: "Redmi Note 12 Pro 5G",
        specs: "50MP | 5000mAh | 67W",
        price: "₹19,999",
      },
    ],
  },
  Poco: {
    description:
      "Performance-first smartphones with gaming-grade specs and flagship processors at disruptive prices.",
    color: "0.65 0.18 310",
    phones: [
      {
        name: "Poco X6 Pro 5G",
        specs: "64MP | 5000mAh | 67W SUPERVOOC",
        price: "₹26,999",
        highlight: "Bestseller",
      },
      { name: "Poco X6 5G", specs: "64MP | 5100mAh | 67W", price: "₹21,999" },
      {
        name: "Poco F5 5G",
        specs: "64MP | 5000mAh | 67W SUPERVOOC",
        price: "₹29,999",
      },
      {
        name: "Poco F5 Pro 5G",
        specs: "64MP | 5160mAh | 67W SUPERVOOC",
        price: "₹41,999",
        highlight: "Flagship",
      },
      {
        name: "Poco M6 Pro 5G",
        specs: "50MP | 5000mAh | 45W",
        price: "₹14,999",
      },
      { name: "Poco M6 5G", specs: "50MP | 5000mAh | 18W", price: "₹9,999" },
      {
        name: "Poco C65 4G",
        specs: "50MP | 5000mAh | 18W Charge",
        price: "₹8,999",
      },
      {
        name: "Poco X5 Pro 5G",
        specs: "108MP | 5000mAh | 67W Turbo",
        price: "₹20,999",
      },
    ],
  },
};

const BRANDS = Object.keys(BRAND_DATA);

function PhoneCard({ phone, index }: { phone: Phone; index: number }) {
  const enquireUrl = `https://wa.me/919876543210?text=Hello%20PJE%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(phone.name)}`;

  return (
    <motion.div
      data-ocid={`smartphones.product.card.${index + 1}`}
      className="bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow flex flex-col gap-3"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display font-bold text-foreground text-base leading-tight">
          {phone.name}
        </h3>
        {phone.highlight && (
          <span className="shrink-0 font-mono-id text-[0.6rem] px-2 py-0.5 rounded bg-gold/15 border border-gold/25 text-gold whitespace-nowrap">
            {phone.highlight}
          </span>
        )}
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        {phone.specs}
      </p>

      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="font-display font-bold text-gold text-lg">
          {phone.price}
        </span>
        <a
          href={enquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`smartphones.enquire.button.${index + 1}`}
          className="flex items-center gap-1.5 btn-gold-outline text-xs px-3 py-2 rounded-lg font-semibold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Enquire
        </a>
      </div>
    </motion.div>
  );
}

export function SmartphonesPage() {
  const [activeTab, setActiveTab] = useState("Vivo");

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-smartphones-hero.dim_800x500.jpg"
            alt="Smartphones"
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
            <div className="section-overline mb-3">Android Collection</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              Premium <span className="text-gold-gradient">Smartphones</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl">
              Curated selection from India's top brands. Vivo, Oppo, Realme,
              Redmi & Poco — all models, all budgets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section
        data-ocid="smartphones.brands.section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList
            data-ocid="smartphones.brands.tab"
            className="bg-obsidian-card border border-gold/12 h-auto p-1 flex-wrap gap-1 mb-2"
          >
            {BRANDS.map((brand) => (
              <TabsTrigger
                key={brand}
                value={brand}
                data-ocid={`smartphones.${brand.toLowerCase()}.tab`}
                className="data-[state=active]:bg-gold data-[state=active]:text-obsidian font-semibold text-muted-foreground text-sm px-5 py-2.5"
              >
                {brand}
              </TabsTrigger>
            ))}
          </TabsList>

          {BRANDS.map((brandName) => (
            <TabsContent key={brandName} value={brandName} className="mt-8">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                  {brandName}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {BRAND_DATA[brandName].description}
                </p>
              </div>

              <AnimatePresence mode="wait">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {BRAND_DATA[brandName].phones.map((phone, idx) => (
                    <PhoneCard key={phone.name} phone={phone} index={idx} />
                  ))}
                </div>
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </main>
  );
}
