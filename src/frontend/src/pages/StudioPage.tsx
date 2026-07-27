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
  CheckCircle,
  Loader2,
  Palette,
  Send,
  Shirt,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const FABRIC_TYPES = [
  "100% Cotton (180 GSM)",
  "Cotton Blend (200 GSM)",
  "Polyester Dry-Fit",
  "Premium Supima Cotton",
  "Organic Cotton",
  "Performance Polo",
];

const PRINT_AREAS = [
  "Front Center",
  "Back Center",
  "Front + Back",
  "Left Chest (Pocket Area)",
  "Full Front",
  "Full Back",
  "Sleeve Print",
];

const PRINT_TYPES = [
  "DTG (Digital Direct Print)",
  "Screen Printing",
  "Embroidery",
  "Vinyl Heat Transfer",
  "Sublimation Print",
  "Puff Print",
];

const COLORS = [
  { name: "Obsidian Black", hex: "#0A0A0E" },
  { name: "Chalk White", hex: "#F5F5F0" },
  { name: "Navy Blue", hex: "#1B2A4A" },
  { name: "Slate Gray", hex: "#64748B" },
  { name: "Forest Green", hex: "#166534" },
  { name: "Crimson Red", hex: "#991B1B" },
  { name: "Royal Purple", hex: "#6D28D9" },
  { name: "Sand Beige", hex: "#D4A96A" },
  { name: "Sky Blue", hex: "#0EA5E9" },
  { name: "Hot Pink", hex: "#EC4899" },
  { name: "Burnt Orange", hex: "#C2410C" },
  { name: "Teal", hex: "#0F766E" },
];

interface FormState {
  name: string;
  phone: string;
  fabric: string;
  color: string;
  printArea: string;
  printType: string;
  quantity: string;
  requirements: string;
  designFile: File | null;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  fabric: "",
  color: "",
  printArea: "",
  printType: "",
  quantity: "",
  requirements: "",
  designFile: null,
};

export function StudioPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((prev) => ({ ...prev, designFile: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setIsSubmitting(true);

    // Simulate submission — send via WhatsApp
    await new Promise((r) => setTimeout(r, 1200));
    const msg = `Hello PJE Custom Studio!\n\nName: ${form.name}\nPhone: ${form.phone}\nFabric: ${form.fabric || "Not specified"}\nColor: ${form.color || "Not specified"}\nPrint Area: ${form.printArea || "Not specified"}\nPrint Type: ${form.printType || "Not specified"}\nQuantity: ${form.quantity || "Not specified"}\n\nRequirements: ${form.requirements}`;
    window.open(
      `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
    setIsSubmitting(false);
    setSubmitted(true);
    toast.success("Design request sent! We'll contact you within 2 hours.");
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-obsidian-mesh bg-noise flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-obsidian-card border border-gold/20 rounded-2xl p-10 text-center"
          data-ocid="studio.success_state"
        >
          <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-display text-2xl font-black text-foreground mb-3">
            Design Request Sent!
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Our design team will review your requirements and contact you within
            2 hours with a quote.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn-gold-outline text-sm px-6 py-3 rounded-lg w-full"
          >
            Submit Another Request
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/pje-custom-studio.dim_800x500.jpg"
            alt="Custom Studio"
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
            <div className="section-overline mb-3">PJE Custom Studio</div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-4">
              Design Your{" "}
              <span className="text-gold-gradient">Perfect Tee</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-2xl">
              Professional t-shirt printing for individuals and businesses.
              Upload your design, choose your specs, and we'll handle the rest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Studio Configurator */}
      <section
        data-ocid="studio.form.section"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Features Sidebar */}
          <aside className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <div className="section-overline mb-3">Why Choose PJE Studio</div>
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: Shirt,
                    title: "Premium Fabrics",
                    desc: "100% cotton, polyester, and blended options from 180-200 GSM",
                  },
                  {
                    icon: Palette,
                    title: "Vibrant Printing",
                    desc: "DTG, screen printing, and embroidery with 12+ color options",
                  },
                  {
                    icon: Upload,
                    title: "Any Design",
                    desc: "Upload your artwork in PNG, JPG, or vector formats",
                  },
                  {
                    icon: CheckCircle,
                    title: "Bulk Orders",
                    desc: "Special pricing for 50+ pieces. Corporate orders welcome",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/15 flex items-center justify-center shrink-0">
                      <f.icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {f.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Hint */}
            <div className="bg-gold/8 border border-gold/20 rounded-xl p-5">
              <p className="section-overline mb-2">Starting Prices</p>
              <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Single Piece</span>
                  <span className="text-gold font-semibold">₹249+</span>
                </div>
                <div className="flex justify-between">
                  <span>10–49 pieces</span>
                  <span className="text-gold font-semibold">₹179+</span>
                </div>
                <div className="flex justify-between">
                  <span>50+ pieces</span>
                  <span className="text-gold font-semibold">₹139+</span>
                </div>
                <div className="flex justify-between">
                  <span>100+ pieces</span>
                  <span className="text-gold font-semibold">Custom Quote</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Design Form */}
          <div className="lg:col-span-3">
            <div className="bg-obsidian-card border border-gold/15 rounded-2xl p-8">
              <div className="mb-6">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Design Now
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Fill in your requirements and we'll create a custom quote.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="studio-name"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      Your Name *
                    </Label>
                    <Input
                      id="studio-name"
                      data-ocid="studio.name.input"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="input-dark"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="studio-phone"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      Phone Number *
                    </Label>
                    <Input
                      id="studio-phone"
                      data-ocid="studio.phone.input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="input-dark"
                      required
                    />
                  </div>
                </div>

                {/* Fabric + Color */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs text-muted-foreground font-medium">
                      Fabric Type
                    </Label>
                    <Select onValueChange={(v) => handleChange("fabric", v)}>
                      <SelectTrigger
                        data-ocid="studio.fabric.select"
                        className="input-dark"
                      >
                        <SelectValue placeholder="Select fabric" />
                      </SelectTrigger>
                      <SelectContent className="bg-obsidian-card border-gold/15">
                        {FABRIC_TYPES.map((f) => (
                          <SelectItem
                            key={f}
                            value={f}
                            className="text-foreground hover:bg-gold/10"
                          >
                            {f}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs text-muted-foreground font-medium">
                      T-Shirt Color
                    </Label>
                    <Select onValueChange={(v) => handleChange("color", v)}>
                      <SelectTrigger
                        data-ocid="studio.color.select"
                        className="input-dark"
                      >
                        <SelectValue placeholder="Choose color" />
                      </SelectTrigger>
                      <SelectContent className="bg-obsidian-card border-gold/15">
                        {COLORS.map((c) => (
                          <SelectItem
                            key={c.name}
                            value={c.name}
                            className="text-foreground hover:bg-gold/10"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full border border-white/20"
                                style={{ backgroundColor: c.hex }}
                              />
                              {c.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Print Area + Print Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs text-muted-foreground font-medium">
                      Print Area
                    </Label>
                    <Select onValueChange={(v) => handleChange("printArea", v)}>
                      <SelectTrigger
                        data-ocid="studio.print_area.select"
                        className="input-dark"
                      >
                        <SelectValue placeholder="Print location" />
                      </SelectTrigger>
                      <SelectContent className="bg-obsidian-card border-gold/15">
                        {PRINT_AREAS.map((p) => (
                          <SelectItem
                            key={p}
                            value={p}
                            className="text-foreground hover:bg-gold/10"
                          >
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-xs text-muted-foreground font-medium">
                      Print Technology
                    </Label>
                    <Select onValueChange={(v) => handleChange("printType", v)}>
                      <SelectTrigger
                        data-ocid="studio.print_type.select"
                        className="input-dark"
                      >
                        <SelectValue placeholder="Print method" />
                      </SelectTrigger>
                      <SelectContent className="bg-obsidian-card border-gold/15">
                        {PRINT_TYPES.map((p) => (
                          <SelectItem
                            key={p}
                            value={p}
                            className="text-foreground hover:bg-gold/10"
                          >
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="studio-qty"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    Quantity Required
                  </Label>
                  <Input
                    id="studio-qty"
                    data-ocid="studio.quantity.input"
                    placeholder="e.g. 25 pieces (Min 1)"
                    value={form.quantity}
                    onChange={(e) => handleChange("quantity", e.target.value)}
                    className="input-dark"
                  />
                </div>

                {/* Design Upload */}
                <div className="flex flex-col gap-1.5">
                  <Label className="text-xs text-muted-foreground font-medium">
                    Upload Design File
                  </Label>
                  <button
                    type="button"
                    data-ocid="studio.design.dropzone"
                    onClick={() => fileRef.current?.click()}
                    className="w-full border border-dashed border-gold/20 rounded-xl p-6 text-center cursor-pointer hover:border-gold/40 hover:bg-gold/5 transition-all"
                  >
                    <Upload className="w-6 h-6 text-gold/50 mx-auto mb-2" />
                    {form.designFile ? (
                      <p className="text-sm text-gold font-medium">
                        {form.designFile.name}
                      </p>
                    ) : (
                      <>
                        <p className="text-sm text-muted-foreground">
                          Click to upload your design
                        </p>
                        <p className="text-xs text-muted-foreground/60 mt-1">
                          PNG, JPG, SVG, PDF (Max 10MB)
                        </p>
                      </>
                    )}
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".png,.jpg,.jpeg,.svg,.pdf,.ai"
                    onChange={handleFileChange}
                    data-ocid="studio.design.upload_button"
                    className="hidden"
                  />
                </div>

                {/* Requirements */}
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="studio-req"
                    className="text-xs text-muted-foreground font-medium"
                  >
                    Additional Requirements
                  </Label>
                  <Textarea
                    id="studio-req"
                    data-ocid="studio.requirements.textarea"
                    placeholder="Describe your design idea, size requirements, special instructions, or any other details..."
                    value={form.requirements}
                    onChange={(e) =>
                      handleChange("requirements", e.target.value)
                    }
                    rows={4}
                    className="input-dark resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-ocid="studio.form.submit_button"
                  className="btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold tracking-wide w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Design Now — Get a Quote
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
