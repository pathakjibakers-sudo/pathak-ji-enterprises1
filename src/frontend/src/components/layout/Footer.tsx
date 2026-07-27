import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const COMPANY_LINKS = [
  { label: "About PJE", to: "/" },
  { label: "Partner Program", to: "/partner" },
  { label: "Verified Support Team", to: "/support" },
  { label: "Member Login", to: "/login" },
] as const;

const PRODUCT_LINKS = [
  { label: "iPhones (6–15 Series)", to: "/iphones" },
  { label: "Smartphones", to: "/smartphones" },
  { label: "Audio by boAt", to: "/audio" },
  { label: "Accessories", to: "/accessories" },
  { label: "Custom Studio", to: "/studio" },
] as const;

const BUSINESS_LINKS = [
  { label: "District Partner Program", to: "/partner" },
  { label: "Agent Dashboard", to: "/dashboard" },
  { label: "Become a Distributor", to: "/partner" },
  { label: "Franchise Inquiry", to: "/partner" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-obsidian border-t border-gold/10 mt-auto">
      {/* Divider line */}
      <div className="divider-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <img
                src="/assets/generated/pje-logo-transparent.dim_300x300.png"
                alt="PJE Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="font-display font-bold text-foreground text-lg leading-tight">
                  Pathak Ji Enterprises
                </div>
                <div className="font-mono-id text-gold text-[0.6rem] tracking-[0.18em] uppercase mt-0.5">
                  Where Premium Meets Excellence
                </div>
              </div>
            </Link>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Lucknow's premier electronics distributor since 2005. Authorized
              retailer for Apple, boAt, Vivo, Oppo, Realme, Redmi &amp; Poco.
              Serving 10,000+ customers across Uttar Pradesh.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Pathak Ji Enterprises, Main Market,
                  <br />
                  Civil Lines, Lucknow – 226001, UP, India
                </span>
              </div>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                +91 98765 43210
              </a>
              <a
                href="mailto:support@pathakjienterprises.com"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                support@pathakjienterprises.com
              </a>
              <a
                href="https://wa.me/919876543210?text=Hello%20PJE%20Platinum%20Support"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp.button"
                className="flex items-center gap-3 text-sm text-green-400 hover:text-green-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                Platinum Support on WhatsApp
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:col-span-3 gap-8">
            {/* Company */}
            <div>
              <h3 className="section-overline mb-4">Company</h3>
              <ul className="flex flex-col gap-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="section-overline mb-4">Products</h3>
              <ul className="flex flex-col gap-2.5">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business */}
            <div>
              <h3 className="section-overline mb-4">Business</h3>
              <ul className="flex flex-col gap-2.5">
                {BUSINESS_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-lg overflow-hidden border border-gold/15 h-52">
          <iframe
            title="PJE Headquarters Location"
            src="https://maps.google.com/maps?q=Civil+Lines,+Lucknow,+Uttar+Pradesh,+India&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Map of PJE Global Headquarters, Civil Lines Lucknow"
          />
        </div>

        {/* Bottom Bar */}
        <div className="divider-gold mt-10 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>
            © {year} Pathak Ji Enterprises. All rights reserved. | GST:
            09ABCDE1234F1Z5
          </span>
          <a
            href={utmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
