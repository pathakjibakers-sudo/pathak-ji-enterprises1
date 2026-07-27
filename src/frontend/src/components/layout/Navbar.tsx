import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "iPhones", to: "/iphones" },
  { label: "Smartphones", to: "/smartphones" },
  { label: "Audio", to: "/audio" },
  { label: "Accessories", to: "/accessories" },
  { label: "Studio", to: "/studio" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav shadow-obsidian-lg"
          : "bg-obsidian/95 border-b border-gold/8"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="nav.home.link"
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src="/assets/generated/pje-logo-transparent.dim_300x300.png"
              alt="PJE Logo"
              className="w-9 h-9 lg:w-11 lg:h-11 object-contain"
            />
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-bold text-foreground text-base lg:text-lg leading-tight tracking-wide">
                Pathak Ji Enterprises
              </span>
              <span className="font-mono-id text-gold text-[0.6rem] tracking-[0.18em] uppercase">
                Premium Electronics
              </span>
            </div>
          </Link>

          {/* Center Nav — Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-150 ${
                  currentPath === link.to
                    ? "text-gold bg-gold/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions — Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/partner"
              data-ocid="nav.partner.primary_button"
              className="btn-gold text-xs px-4 py-2 rounded-md font-semibold tracking-wide"
            >
              Partner Program
            </Link>
            <Link
              to="/login"
              data-ocid="nav.login.secondary_button"
              className="btn-gold-outline text-xs px-4 py-2 rounded-md tracking-wide"
            >
              Member Login
            </Link>
          </div>

          {/* Hamburger — Mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            data-ocid="nav.menu.toggle"
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden border-t border-gold/10 bg-obsidian/98 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                  className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                    currentPath === link.to
                      ? "text-gold bg-gold/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-gold/10 flex flex-col gap-2">
                <Link
                  to="/partner"
                  data-ocid="nav.mobile.partner.primary_button"
                  className="btn-gold text-sm px-4 py-3 rounded-lg text-center font-semibold"
                >
                  Partner Program
                </Link>
                <Link
                  to="/login"
                  data-ocid="nav.mobile.login.secondary_button"
                  className="btn-gold-outline text-sm px-4 py-3 rounded-lg text-center"
                >
                  Member Login
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
