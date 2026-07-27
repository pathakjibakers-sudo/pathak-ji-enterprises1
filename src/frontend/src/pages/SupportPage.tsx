import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, Phone, ShieldCheck, Star, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { AgentWithoutPassword } from "../backend.d";
import { useGetAllAgents } from "../hooks/useQueries";

/* ─── Static Fallback Agents ─────────────────────────────────────────────── */

const SAMPLE_AGENTS: AgentWithoutPassword[] = [
  {
    id: "PJE-001",
    name: "Rajesh Kumar Pathak",
    region: "Lucknow, UP",
    photoUrl: "/assets/generated/agent-marcus.dim_400x400.jpg",
    mobile: "919876543210",
  },
  {
    id: "PJE-002",
    name: "Priya Sharma",
    region: "Kanpur, UP",
    photoUrl: "/assets/generated/agent-priya.dim_400x400.jpg",
    mobile: "919876543211",
  },
  {
    id: "PJE-003",
    name: "Aditya Singh",
    region: "Varanasi, UP",
    photoUrl: "/assets/generated/agent-jordan.dim_400x400.jpg",
    mobile: "919876543212",
  },
  {
    id: "PJE-004",
    name: "Sunita Verma",
    region: "Agra, UP",
    photoUrl: "/assets/generated/agent-simone.dim_400x400.jpg",
    mobile: "919876543213",
  },
  {
    id: "PJE-005",
    name: "Vikram Tiwari",
    region: "Allahabad, UP",
    photoUrl: "/assets/generated/agent-elias.dim_400x400.jpg",
    mobile: "919876543214",
  },
  {
    id: "PJE-006",
    name: "Anjali Mishra",
    region: "Gorakhpur, UP",
    photoUrl: "/assets/generated/agent-helena.dim_400x400.jpg",
    mobile: "919876543215",
  },
];

/* ─── WhatsApp Icon ───────────────────────────────────────────────────────── */

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Avatar ─────────────────────────────────────────────────────────────── */

function AgentAvatar({
  name,
  photoUrl,
  index,
}: {
  name: string;
  photoUrl: string;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const hues = [85, 200, 160, 280, 35, 320];
  const hue = hues[index % hues.length];

  return (
    <div className="relative w-full aspect-square overflow-hidden rounded-t-xl">
      {!imgError && photoUrl ? (
        <img
          src={photoUrl}
          alt={`${name} portrait`}
          className="w-full h-full object-cover object-top"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center text-4xl font-display font-bold text-obsidian"
          style={{
            background: `linear-gradient(135deg, oklch(0.72 0.12 ${hue}), oklch(0.55 0.09 ${hue + 15}))`,
          }}
        >
          {initials}
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
      <div className="absolute bottom-3 inset-x-0 flex justify-center">
        <div className="badge-verified flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold">
          <CheckCircle className="w-3.5 h-3.5" />
          Verified Professional
        </div>
      </div>
    </div>
  );
}

/* ─── Agent Card ─────────────────────────────────────────────────────────── */

function AgentCard({
  agent,
  index,
}: { agent: AgentWithoutPassword; index: number }) {
  const whatsappUrl = `https://wa.me/${agent.mobile}`;

  return (
    <motion.article
      data-ocid={`support_team.item.${index + 1}`}
      className="bg-obsidian-card border border-gold/12 rounded-xl overflow-hidden card-lift card-gold-glow flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <AgentAvatar name={agent.name} photoUrl={agent.photoUrl} index={index} />

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2">
          <span className="agent-id-tag font-mono-id text-xs font-semibold px-2.5 py-1 rounded-md tracking-widest uppercase">
            {agent.id}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-foreground leading-tight">
          {agent.name}
        </h3>

        {agent.region && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
            {agent.region}
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="w-4 h-4 shrink-0 text-gold/60" />
          <span className="font-mono-id tracking-wide">+{agent.mobile}</span>
        </div>

        <div className="mt-auto pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`support_team.whatsapp_button.${index + 1}`}
            className="btn-whatsapp w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500"
            aria-label={`Connect with ${agent.name} on WhatsApp`}
          >
            <WhatsAppIcon className="w-4.5 h-4.5" />
            Connect with Agent
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Skeleton Card ──────────────────────────────────────────────────────── */

function SkeletonCard() {
  return (
    <div className="bg-obsidian-card border border-gold/10 rounded-xl overflow-hidden">
      <Skeleton className="w-full aspect-square bg-obsidian-elevated" />
      <div className="p-5 flex flex-col gap-3">
        <Skeleton className="h-6 w-20 rounded-md bg-obsidian-elevated" />
        <Skeleton className="h-7 w-40 bg-obsidian-elevated" />
        <Skeleton className="h-4 w-32 bg-obsidian-elevated" />
        <Skeleton className="h-10 w-full rounded-lg mt-1 bg-obsidian-elevated" />
      </div>
    </div>
  );
}

/* ─── Trust Bar ──────────────────────────────────────────────────────────── */

function TrustBar() {
  const stats = [
    { icon: ShieldCheck, label: "Identity Verified", value: "100%" },
    { icon: Star, label: "Avg. Rating", value: "4.9 / 5" },
    { icon: Users, label: "Clients Served", value: "12,000+" },
  ];

  return (
    <motion.div
      className="grid grid-cols-3 gap-px bg-gold/8 rounded-xl overflow-hidden mb-12 border border-gold/12"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {stats.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="bg-obsidian-card flex flex-col items-center justify-center gap-1.5 py-6 px-3 text-center"
        >
          <Icon className="w-5 h-5 text-gold" />
          <span className="font-display text-xl font-bold text-foreground">
            {value}
          </span>
          <span className="text-xs text-muted-foreground font-medium font-mono-id tracking-wide">
            {label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export function SupportPage() {
  const { data: backendAgents, isLoading, isError } = useGetAllAgents();

  const agents: AgentWithoutPassword[] =
    Array.isArray(backendAgents) && backendAgents.length > 0
      ? (backendAgents as AgentWithoutPassword[])
      : SAMPLE_AGENTS;

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      <section
        data-ocid="support_team.section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12"
      >
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold">Background-Checked Professionals</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black mb-4 leading-tight">
            <span className="text-foreground">Verified </span>
            <span className="text-gold-gradient">Support Team</span>
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Every agent has undergone rigorous identity verification,
            professional training, and background screening. Connect with
            confidence.
          </p>
        </motion.div>

        {/* Trust Stats */}
        <TrustBar />

        {/* Agent Grid */}
        {isLoading ? (
          <div
            data-ocid="support_team.loading_state"
            className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((key) => (
              <SkeletonCard key={key} />
            ))}
          </div>
        ) : isError ? (
          <div
            data-ocid="support_team.error_state"
            className="text-center py-16"
          >
            <div className="inline-flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-destructive" />
              </div>
              <p className="text-muted-foreground text-sm">
                Unable to load from backend. Showing local team directory.
              </p>
            </div>
          </div>
        ) : agents.length === 0 ? (
          <div
            data-ocid="support_team.empty_state"
            className="text-center py-20 border border-dashed border-gold/15 rounded-xl bg-obsidian-card/50"
          >
            <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">
              No agents available at this time.
            </p>
          </div>
        ) : (
          <AnimatePresence>
            <ul
              data-ocid="support_team.list"
              className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 list-none p-0 m-0"
              aria-label="Verified support agents"
            >
              {agents.map((agent, index) => (
                <li key={agent.id} className="list-none">
                  <AgentCard agent={agent} index={index} />
                </li>
              ))}
            </ul>
          </AnimatePresence>
        )}
      </section>
    </main>
  );
}
