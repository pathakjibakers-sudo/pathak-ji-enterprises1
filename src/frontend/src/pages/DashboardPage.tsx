import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  Download,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { AgentWithoutPassword } from "../backend.d";

const QUICK_LINKS: Array<{
  icon: React.ElementType;
  title: string;
  desc: string;
  to: string;
  external?: boolean;
  label: string;
}> = [
  {
    icon: Package,
    title: "Product Catalog",
    desc: "Browse latest inventory and pricing",
    to: "/iphones",
    label: "View Catalog",
  },
  {
    icon: Users,
    title: "Support Team",
    desc: "Connect with fellow verified agents",
    to: "/support",
    label: "Meet Team",
  },
  {
    icon: BarChart2,
    title: "Sales Resources",
    desc: "Access marketing materials and assets",
    to: "/partner",
    label: "Resources",
  },
  {
    icon: MessageCircle,
    title: "Contact HQ",
    desc: "Reach PJE headquarters on WhatsApp",
    to: "https://wa.me/919876543210?text=Hello%20PJE%20HQ",
    external: true,
    label: "Contact Now",
  },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const [agent, setAgent] = useState<AgentWithoutPassword | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("pje_agent");
    if (!stored) {
      void navigate({ to: "/login" });
      return;
    }
    try {
      setAgent(JSON.parse(stored) as AgentWithoutPassword);
    } catch {
      void navigate({ to: "/login" });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("pje_agent");
    toast.success("You've been signed out.");
    void navigate({ to: "/login" });
  };

  if (!agent) return null;

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Dashboard Header */}
      <section className="bg-obsidian-surface border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <div className="section-overline mb-1">Agent Dashboard</div>
              <h1 className="font-display text-2xl sm:text-3xl font-black text-foreground">
                Welcome back,{" "}
                <span className="text-gold-gradient">{agent.name}</span>
              </h1>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="dashboard.logout.button"
              className="btn-gold-outline flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agent Profile Card */}
          <motion.div
            data-ocid="dashboard.agent.card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-obsidian-card border border-gold/20 rounded-2xl overflow-hidden">
              {/* Photo */}
              <div className="relative h-48">
                {agent.photoUrl ? (
                  <img
                    src={agent.photoUrl}
                    alt={agent.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                    <span className="font-display text-5xl font-black text-gold">
                      {agent.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-card/80 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <div className="badge-verified flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Agent
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-black text-xl text-foreground">
                    {agent.name}
                  </h2>
                  <span className="agent-id-tag font-mono-id text-xs px-2.5 py-1 rounded-md tracking-widest uppercase">
                    {agent.id}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-gold shrink-0" />
                  <span>{agent.region || "Uttar Pradesh"}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <span className="font-mono-id">+{agent.mobile}</span>
                </div>

                <a
                  href={`https://wa.me/${agent.mobile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="dashboard.whatsapp.button"
                  className="btn-whatsapp w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold mt-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Open WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quick Links + Welcome */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Welcome message */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-gradient-to-br from-gold/10 via-obsidian-card to-obsidian-card border border-gold/15 rounded-2xl p-6"
            >
              <h3 className="font-display font-bold text-foreground mb-2">
                Your Agent Portal
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You're signed in as a verified PJE agent. Access the product
                catalog, download marketing materials, connect with HQ, and
                manage your district partnerships from this dashboard.
              </p>
            </motion.div>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUICK_LINKS.map((link, i) => (
                <motion.div
                  key={link.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                >
                  {link.external ? (
                    <a
                      href={link.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`dashboard.quick_link.button.${i + 1}`}
                      className="group flex flex-col gap-3 bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/15 flex items-center justify-center">
                        <link.icon className="w-4.5 h-4.5 text-gold" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground text-sm">
                          {link.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {link.desc}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-gold text-xs font-semibold mt-auto">
                        {link.label}
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                      </div>
                    </a>
                  ) : (
                    <Link
                      to={link.to as "/iphones" | "/support" | "/partner"}
                      data-ocid={`dashboard.quick_link.link.${i + 1}`}
                      className="group flex flex-col gap-3 bg-obsidian-card border border-gold/12 rounded-xl p-5 card-lift card-gold-glow"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/15 flex items-center justify-center">
                        <link.icon className="w-4.5 h-4.5 text-gold" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground text-sm">
                          {link.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {link.desc}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-gold text-xs font-semibold mt-auto">
                        {link.label}
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Download Materials */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="bg-obsidian-card border border-gold/12 rounded-xl p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-gold" />
                  <div>
                    <p className="font-display font-bold text-foreground text-sm">
                      Download Materials
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Product brochures, price lists &amp; marketing assets
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919876543210?text=Hello%20PJE%2C%20I%20need%20download%20materials"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="dashboard.download.button"
                  className="btn-gold-outline text-xs px-4 py-2 rounded-lg font-semibold whitespace-nowrap"
                >
                  Request via WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
