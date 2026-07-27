import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Package,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";

const STATS = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Products" },
  { value: "50+", label: "District Partners" },
  { value: "15+", label: "Years Excellence" },
];

const CATEGORIES = [
  {
    title: "iPhones",
    subtitle: "iPhone 6 – 15 Pro Series",
    description:
      "Authentic Apple iPhones from iPhone 6 to the latest iPhone 15 Pro Max. All models, all storage variants.",
    to: "/iphones" as const,
    image: "/assets/generated/pje-iphones-hero.dim_800x500.jpg",
    badge: "Apple Authorized",
    ocid: "home.iphones.card",
  },
  {
    title: "Smartphones",
    subtitle: "Vivo · Oppo · Realme · Redmi · Poco",
    description:
      "Premium Android smartphones from India's top brands. Budget to flagship — curated for every need.",
    to: "/smartphones" as const,
    image: "/assets/generated/pje-smartphones-hero.dim_800x500.jpg",
    badge: "Multi-Brand",
    ocid: "home.smartphones.card",
  },
  {
    title: "Audio",
    subtitle: "boAt Airdopes · Neckbands · Earphones",
    description:
      "Premium audio experiences from boAt. Wireless earbuds, neckbands, and high-fidelity wired earphones.",
    to: "/audio" as const,
    image: "/assets/generated/pje-audio-hero.dim_800x500.jpg",
    badge: "boAt Official",
    ocid: "home.audio.card",
  },
  {
    title: "Accessories",
    subtitle: "Chargers · Covers · Keypad Phones",
    description:
      "Complete your device ecosystem. Universal chargers, premium glass covers, and feature phones.",
    to: "/accessories" as const,
    image: "/assets/generated/pje-accessories-hero.dim_800x500.jpg",
    badge: "All Brands",
    ocid: "home.accessories.card",
  },
  {
    title: "Custom Studio",
    subtitle: "T-Shirt Printing · Custom Design",
    description:
      "Professional garment printing studio. Upload your design or create from scratch. Bulk orders welcome.",
    to: "/studio" as const,
    image: "/assets/generated/pje-custom-studio.dim_800x500.jpg",
    badge: "Design Now",
    ocid: "home.studio.card",
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "100% Genuine Products",
    description:
      "Every product is verified authentic. Manufacturer warranty on all devices.",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Delivery",
    description:
      "Same-day dispatch across Lucknow. 48-hour delivery to all UP districts.",
  },
  {
    icon: Award,
    title: "District Partner Network",
    description:
      "50+ verified district partners across Uttar Pradesh serving local markets.",
  },
  {
    icon: Star,
    title: "Platinum Support",
    description:
      "Dedicated WhatsApp support team available 7 days a week for all queries.",
  },
];

const staggerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function HomePage() {
  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        data-ocid="home.hero.section"
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-hero-banner.dim_1400x700.jpg"
            alt="PJE Hero Banner"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="section-overline text-gold">
                Lucknow's Premier Electronics Distributor
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight mb-6">
              <span className="text-foreground block">Where Premium</span>
              <span className="text-gold-gradient block">Meets Excellence</span>
            </h1>

            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
              Pathak Ji Enterprises is Uttar Pradesh's most trusted electronics
              distributor. iPhones, premium smartphones, audio gear, and custom
              merchandise — all under one roof since 2005.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/iphones"
                data-ocid="home.hero.primary_button"
                className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-sm font-bold tracking-wide"
              >
                Explore iPhones
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/partner"
                data-ocid="home.hero.secondary_button"
                className="btn-gold-outline inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-sm font-semibold tracking-wide"
              >
                Become a Partner
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="relative -mt-1 bg-obsidian-surface border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gold/8 rounded-xl overflow-hidden border border-gold/12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-obsidian-card flex flex-col items-center justify-center gap-1 py-8 px-4"
              >
                <span className="stat-number text-3xl lg:text-4xl">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground font-medium tracking-wide uppercase font-mono-id">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Category Cards ─────────────────────────────────────────────────── */}
      <section
        data-ocid="home.categories.section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-overline mb-3">Our Collections</div>
          <h2 className="font-display text-4xl lg:text-5xl font-black text-foreground mb-4">
            Everything You Need
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Five curated categories covering every electronics need — from
            flagship smartphones to custom merchandise.
          </p>
        </motion.div>

        <motion.div
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CATEGORIES.map((cat, i) => (
            <motion.div key={cat.title} variants={itemVariant}>
              <Link
                to={cat.to}
                data-ocid={cat.ocid}
                className="group block rounded-xl overflow-hidden border border-gold/12 card-lift card-gold-glow bg-obsidian-card"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 product-img-overlay" />
                  <div className="absolute top-3 right-3">
                    <span className="badge-verified text-xs px-2.5 py-1 rounded-full font-semibold">
                      {cat.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="font-mono-id text-gold text-[0.65rem] tracking-[0.15em] uppercase mb-1">
                    {cat.subtitle}
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-gold text-sm font-semibold">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Business Portal Card */}
          <motion.div variants={itemVariant}>
            <Link
              to="/partner"
              data-ocid="home.partner.card"
              className="group block rounded-xl overflow-hidden border border-gold/20 card-lift bg-gradient-to-br from-gold/15 via-obsidian-card to-obsidian-card"
            >
              <div className="p-8 h-full flex flex-col justify-between min-h-[280px]">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-gold/15 border border-gold/25 flex items-center justify-center mb-5">
                    <Users className="w-6 h-6 text-gold" />
                  </div>
                  <div className="font-mono-id text-gold text-[0.65rem] tracking-[0.15em] uppercase mb-1">
                    Business Portal
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    District Partner Program
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Join PJE's exclusive distributor network. Exclusive
                    territory rights, marketing support, and premium margins.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-gold text-sm font-semibold mt-6">
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Why PJE ─────────────────────────────────────────────────────────── */}
      <section className="bg-obsidian-surface border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="section-overline mb-3">Why Choose PJE</div>
            <h2 className="font-display text-4xl lg:text-5xl font-black text-foreground">
              The PJE Promise
            </h2>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariant}
                className="p-6 rounded-xl border border-gold/12 bg-obsidian-card card-gold-glow"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/12 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-gold/20 bg-gradient-to-br from-gold/10 via-obsidian-elevated to-obsidian-elevated p-12 text-center"
        >
          <div className="absolute inset-0 bg-noise opacity-50" />
          <div className="relative">
            <Package className="w-12 h-12 text-gold mx-auto mb-6 opacity-80" />
            <h2 className="font-display text-3xl lg:text-4xl font-black text-foreground mb-4">
              Ready to Join the PJE Network?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-base">
              Become a District Partner and unlock exclusive territory rights,
              premium margins, and dedicated support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/partner"
                data-ocid="home.cta.primary_button"
                className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-sm font-bold tracking-wide"
              >
                Apply for Partnership
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/support"
                data-ocid="home.cta.secondary_button"
                className="btn-gold-outline inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-sm font-semibold"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
