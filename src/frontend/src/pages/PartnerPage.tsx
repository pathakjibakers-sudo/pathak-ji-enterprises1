import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BookOpen,
  CheckCircle,
  Headphones,
  Loader2,
  MapPin,
  Send,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitPartnerInquiry } from "../hooks/useQueries";

const BENEFITS = [
  {
    icon: MapPin,
    title: "Exclusive Territory Rights",
    description:
      "Lock in your district with exclusive distribution rights. No competing PJE partners in your territory.",
  },
  {
    icon: TrendingUp,
    title: "Premium Margins",
    description:
      "Industry-best margins up to 25% on iPhones and 30% on accessories. Transparent pricing with zero hidden costs.",
  },
  {
    icon: BookOpen,
    title: "Training & Certification",
    description:
      "Comprehensive product training, sales certification, and quarterly business reviews with the PJE leadership team.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "24/7 Platinum Support via WhatsApp. Dedicated partner relationship manager for all your business needs.",
  },
  {
    icon: Users,
    title: "Marketing Resources",
    description:
      "Co-branded marketing materials, social media support, and local advertising assistance included.",
  },
  {
    icon: Award,
    title: "Annual Awards Program",
    description:
      "Top performing partners are recognized at the PJE Annual Conclave with cash prizes and travel incentives.",
  },
];

const INVESTMENT_OPTIONS = [
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "₹10,00,000+",
];

interface FormState {
  name: string;
  city: string;
  district: string;
  phone: string;
  investmentCapacity: string;
  message: string;
}

const INITIAL: FormState = {
  name: "",
  city: "",
  district: "",
  phone: "",
  investmentCapacity: "",
  message: "",
};

export function PartnerPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitPartnerInquiry();

  const handleChange = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.district) {
      toast.error("Please fill in name, phone, and district.");
      return;
    }
    try {
      await mutation.mutateAsync({
        name: form.name,
        city: form.city,
        district: form.district,
        phone: form.phone,
        investmentCapacity: form.investmentCapacity,
        message: form.message,
      });
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll contact you within 24 hours.");
    } catch {
      toast.error("Failed to submit. Please try WhatsApp directly.");
    }
  };

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-partner-hero.dim_800x500.jpg"
            alt="Partner Program"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 to-obsidian" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="section-overline text-gold">
                Limited Territories Available
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              District Partner{" "}
              <span className="text-gold-gradient">Program</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mb-8">
              Join PJE's elite network of 50+ district partners across Uttar
              Pradesh. Exclusive territory, premium margins, and a proven
              business model since 2005.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { value: "50+", label: "Active Partners" },
                { value: "UP", label: "State Coverage" },
                { value: "25%+", label: "Avg. Margins" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="stat-number text-3xl font-black">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 font-mono-id tracking-wider uppercase">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-obsidian-surface border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="section-overline mb-2">Partner Benefits</div>
            <h2 className="font-display text-3xl lg:text-4xl font-black text-foreground">
              Why Partner with PJE?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-obsidian-card border border-gold/12 rounded-xl p-6 card-gold-glow"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/12 border border-gold/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        data-ocid="partner.inquiry.section"
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="section-overline mb-2">Apply Now</div>
          <h2 className="font-display text-3xl font-black text-foreground mb-3">
            Start Your Partnership Journey
          </h2>
          <p className="text-muted-foreground text-sm">
            Fill out the form below and our business development team will reach
            out within 24 hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            data-ocid="partner.inquiry.success_state"
            className="bg-obsidian-card border border-gold/20 rounded-2xl p-10 text-center"
          >
            <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4" />
            <h3 className="font-display text-xl font-black text-foreground mb-2">
              Application Received!
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Thank you, {form.name}! Our team will contact you at {form.phone}{" "}
              within 24 hours to discuss your district partnership.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm(INITIAL);
              }}
              className="btn-gold-outline px-6 py-3 rounded-lg text-sm w-full"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        ) : (
          <div className="bg-obsidian-card border border-gold/15 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="partner-name"
                  className="text-xs text-muted-foreground font-medium"
                >
                  Full Name *
                </Label>
                <Input
                  id="partner-name"
                  data-ocid="partner.name.input"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="input-dark"
                  required
                />
              </div>

              {/* City + District */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="partner-city"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    City
                  </Label>
                  <Input
                    id="partner-city"
                    data-ocid="partner.city.input"
                    placeholder="Your city"
                    value={form.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    className="input-dark"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="partner-district"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    District *
                  </Label>
                  <Input
                    id="partner-district"
                    data-ocid="partner.district.input"
                    placeholder="e.g. Lucknow, Kanpur, Varanasi"
                    value={form.district}
                    onChange={(e) => handleChange("district", e.target.value)}
                    className="input-dark"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="partner-phone"
                  className="text-xs text-muted-foreground font-medium"
                >
                  Phone Number *
                </Label>
                <Input
                  id="partner-phone"
                  data-ocid="partner.phone.input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="input-dark"
                  required
                />
              </div>

              {/* Investment Capacity */}
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-muted-foreground font-medium">
                  Investment Capacity
                </Label>
                <Select
                  onValueChange={(v) => handleChange("investmentCapacity", v)}
                >
                  <SelectTrigger
                    data-ocid="partner.investment.select"
                    className="input-dark"
                  >
                    <SelectValue placeholder="Select investment range" />
                  </SelectTrigger>
                  <SelectContent className="bg-obsidian-card border-gold/15">
                    {INVESTMENT_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt}
                        value={opt}
                        className="text-foreground hover:bg-gold/10"
                      >
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="partner-message"
                  className="text-xs text-muted-foreground font-medium"
                >
                  Message / Business Background
                </Label>
                <Textarea
                  id="partner-message"
                  data-ocid="partner.message.textarea"
                  placeholder="Tell us about your current business, retail experience, and why you want to partner with PJE..."
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  rows={4}
                  className="input-dark resize-none"
                />
              </div>

              {mutation.isError && (
                <p
                  data-ocid="partner.inquiry.error_state"
                  className="text-destructive text-xs text-center"
                >
                  Failed to submit inquiry. Please try WhatsApp directly or call
                  +91 98765 43210.
                </p>
              )}

              <button
                type="submit"
                disabled={mutation.isPending}
                data-ocid="partner.inquiry.submit_button"
                className="btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold tracking-wide w-full disabled:opacity-60"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Partnership Application
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}
