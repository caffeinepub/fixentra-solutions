import {
  type FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Backend } from "./backend";
import { useActor } from "./hooks/useActor";

// ─── Scroll reveal hook ──────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Reveal the container and stagger children
          el.classList.add("visible");
          const children = el.querySelectorAll<HTMLElement>(".reveal-child");
          let i = 0;
          for (const child of children) {
            const delay = i * 100;
            setTimeout(() => child.classList.add("visible"), delay);
            i++;
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// ─── SVG Icons ───────────────────────────────────────────────────────────────
const BoltIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M13 2L4.09 12.87a.5.5 0 0 0 .38.83H11l-2 9 10.91-10.87a.5.5 0 0 0-.38-.83H13l2-9z" />
  </svg>
);

const BuildingIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M9 22V12h6v10M9 7h.01M15 7h.01M9 11h.01M15 11h.01" />
  </svg>
);

const StarIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CheckIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PhoneIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 5.97 5.97l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const MapPinIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const MenuIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

const LoaderIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={`animate-spin ${className}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

// ─── Product icons ────────────────────────────────────────────────────────────
const AnchorBoltIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <rect x="20" y="4" width="8" height="6" rx="2" fill="oklch(0.68 0.19 42)" />
    <rect x="22" y="10" width="4" height="26" fill="oklch(0.68 0.19 42/0.9)" />
    <path
      d="M16 36 C16 42 32 42 32 36"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <line
      x1="14"
      y1="36"
      x2="34"
      y2="36"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const TBoltIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <rect
      x="8"
      y="10"
      width="32"
      height="8"
      rx="2"
      fill="oklch(0.68 0.19 42)"
    />
    <rect
      x="21"
      y="18"
      width="6"
      height="22"
      rx="1"
      fill="oklch(0.68 0.19 42/0.9)"
    />
    <rect
      x="18"
      y="36"
      width="12"
      height="4"
      rx="1"
      fill="oklch(0.68 0.19 42)"
    />
  </svg>
);

const ScrewIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <rect
      x="18"
      y="4"
      width="12"
      height="8"
      rx="2"
      fill="oklch(0.68 0.19 42)"
    />
    <line
      x1="20"
      y1="7"
      x2="28"
      y2="7"
      stroke="oklch(0.1 0.01 42)"
      strokeWidth="1.5"
    />
    <rect x="22" y="12" width="4" height="4" fill="oklch(0.68 0.19 42/0.9)" />
    <path
      d="M22 16 L20 44 M26 16 L28 44"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2"
    />
    <path
      d="M20 22 L28 22 M19 28 L29 28 M18 34 L30 34 M17 40 L31 40"
      stroke="oklch(0.68 0.19 42/0.7)"
      strokeWidth="1"
    />
  </svg>
);

const NutBoltIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <polygon
      points="24,4 34,9 34,21 24,26 14,21 14,9"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2.5"
      fill="oklch(0.68 0.19 42/0.2)"
    />
    <circle
      cx="24"
      cy="15"
      r="4"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2"
      fill="none"
    />
    <rect x="22.5" y="26" width="3" height="18" fill="oklch(0.68 0.19 42)" />
    <path
      d="M20 38 L28 38 M19 42 L29 42"
      stroke="oklch(0.68 0.19 42/0.8)"
      strokeWidth="1.5"
    />
  </svg>
);

const WasherIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <ellipse
      cx="24"
      cy="20"
      rx="18"
      ry="6"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2.5"
      fill="oklch(0.68 0.19 42/0.1)"
    />
    <ellipse
      cx="24"
      cy="20"
      rx="8"
      ry="3"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2"
      fill="oklch(0.155 0.038 254)"
    />
    <path
      d="M6 20 L6 28 C6 32 14 36 24 36 C34 36 42 32 42 28 L42 20"
      stroke="oklch(0.68 0.19 42/0.6)"
      strokeWidth="2"
      fill="none"
    />
    <ellipse
      cx="24"
      cy="28"
      rx="18"
      ry="6"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2"
      fill="oklch(0.68 0.19 42/0.15)"
    />
  </svg>
);

const HighTensileIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <polygon
      points="24,2 36,8 36,14 24,18 12,14 12,8"
      fill="oklch(0.68 0.19 42)"
    />
    <rect x="22" y="18" width="4" height="4" fill="oklch(0.68 0.19 42/0.9)" />
    <rect x="21" y="22" width="6" height="20" fill="oklch(0.68 0.19 42/0.85)" />
    <path
      d="M19 24 L29 24 M18 28 L30 28 M17 32 L31 32 M16 36 L32 36 M17 40 L31 40"
      stroke="oklch(0.155 0.038 254)"
      strokeWidth="0.75"
    />
    <line
      x1="18"
      y1="42"
      x2="30"
      y2="42"
      stroke="oklch(0.68 0.19 42)"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Feature icons
const FactoryIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-7 h-7"
  >
    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16z" />
    <path d="M17 18h1M13 18h1M9 18h1" />
  </svg>
);

const TagIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-7 h-7"
  >
    <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l7.29-7.29a1 1 0 0 0 0-1.41z" />
    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-7 h-7"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const ZapIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-7 h-7"
  >
    <path d="M13 2L4.09 12.87a.5.5 0 0 0 .38.83H11l-2 9 10.91-10.87a.5.5 0 0 0-.38-.83H13l2-9z" />
  </svg>
);

const MapIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-7 h-7"
  >
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
    <line x1="9" y1="3" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="21" />
  </svg>
);

const HandshakeIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-7 h-7"
  >
    <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
    <path d="M12 5.36 8.87 8.5a2.13 2.13 0 0 0 0 3 2.13 2.13 0 0 0 3 0l2.13-2.13" />
  </svg>
);

// ─── Nav Component ────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  }, []);

  const navLinks = [
    { id: "home", label: "Home", ocid: "nav.home_link" },
    { id: "products", label: "Products", ocid: "nav.products_link" },
    { id: "about", label: "About", ocid: "nav.about_link" },
    { id: "whyus", label: "Why Us", ocid: "nav.whyus_link" },
    { id: "contact", label: "Contact", ocid: "nav.contact_link" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.155_0.038_254/0.97)] backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded-lg p-1"
            aria-label="Fixentra Solutions — scroll to top"
          >
            <div className="w-9 h-9 rounded-lg bg-orange flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <BoltIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-white tracking-tight">
                Fixentra
              </span>
              <span className="font-display text-xs text-[oklch(0.68_0.19_42)] font-semibold tracking-widest uppercase">
                Solutions
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={link.ocid}
                onClick={() => scrollTo(link.id)}
                className="px-4 py-2 text-sm font-body font-medium text-[oklch(0.8_0.01_250)] hover:text-white hover:bg-[oklch(0.265_0.065_252/0.5)] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            type="button"
            data-ocid="nav.quote_button"
            onClick={() => scrollTo("contact")}
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-orange text-white font-display font-semibold text-sm rounded-lg hover:bg-orange-hover transition-all duration-200 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.155_0.038_254)]"
          >
            <BoltIcon className="w-4 h-4" />
            Get a Quote
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.mobile_menu_toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white rounded-lg hover:bg-[oklch(0.265_0.065_252/0.5)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[oklch(0.18_0.04_254/0.98)] backdrop-blur-md border-t border-[oklch(0.32_0.05_252)] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={link.ocid}
              onClick={() => scrollTo(link.id)}
              className="w-full text-left px-4 py-3 text-sm font-body font-medium text-[oklch(0.8_0.01_250)] hover:text-white hover:bg-[oklch(0.265_0.065_252/0.5)] rounded-lg transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="nav.quote_button"
            onClick={() => scrollTo("contact")}
            className="w-full mt-2 px-4 py-3 bg-orange text-white font-display font-semibold text-sm rounded-lg hover:bg-orange-hover transition-all duration-200"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.14 0.04 254) 0%, oklch(0.18 0.055 252) 40%, oklch(0.155 0.038 254) 100%)",
      }}
    >
      {/* Hex pattern overlay */}
      <div
        className="absolute inset-0 hex-pattern opacity-40"
        aria-hidden="true"
      />

      {/* Gradient vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 40%, oklch(0.265 0.065 252 / 0.3) 0%, transparent 65%), radial-gradient(ellipse at 20% 80%, oklch(0.68 0.19 42 / 0.08) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative bolt shape */}
      <div
        className="absolute right-[5%] top-[15%] opacity-[0.04] pointer-events-none"
        aria-hidden="true"
      >
        <BoltIcon className="w-96 h-96 text-white" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Brand label */}
        <div className="animate-slide-up inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[oklch(0.68_0.19_42/0.4)] rounded-full bg-[oklch(0.68_0.19_42/0.1)]">
          <BoltIcon className="w-3.5 h-3.5 text-[oklch(0.68_0.19_42)]" />
          <span className="text-[oklch(0.68_0.19_42)] text-xs font-display font-bold tracking-[0.2em] uppercase">
            Fixentra Solutions
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-slide-up-delay-1 font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.95] tracking-tight mb-6">
          Precision{" "}
          <span
            className="relative"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.19 42), oklch(0.75 0.18 55))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Fastening
          </span>
          <br />
          Solutions
        </h1>

        {/* Subheadline */}
        <p className="animate-slide-up-delay-2 font-body text-xl sm:text-2xl text-[oklch(0.75_0.02_250)] font-medium mb-4 max-w-3xl mx-auto">
          Strong, reliable and modern industrial fasteners supplier across
          India.
        </p>

        {/* Body text */}
        <p className="animate-slide-up-delay-3 font-body text-base sm:text-lg text-[oklch(0.62_0.01_250)] max-w-2xl mx-auto mb-10 leading-relaxed">
          We deliver high-quality fastening products directly from trusted
          manufacturers with competitive pricing and timely supply.
        </p>

        {/* CTAs */}
        <div className="animate-slide-up-delay-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            type="button"
            data-ocid="hero.quote_button"
            onClick={() => scrollTo("contact")}
            className="group flex items-center gap-2.5 px-8 py-4 bg-orange text-white font-display font-bold text-base rounded-xl hover:bg-orange-hover transition-all duration-200 hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.155_0.038_254)]"
          >
            <BoltIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Get a Quote
          </button>
          <button
            type="button"
            data-ocid="hero.contact_button"
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2.5 px-8 py-4 border-2 border-white/30 text-white font-display font-bold text-base rounded-xl hover:border-white/60 hover:bg-white/5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.155_0.038_254)]"
          >
            Contact Now
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 text-[oklch(0.45_0.02_250)]">
          <span className="text-xs font-body tracking-widest uppercase">
            Scroll to explore
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[oklch(0.45_0.02_250)] to-transparent" />
        </div>
      </div>
    </section>
  );
}

// ─── Products Section ─────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    icon: <AnchorBoltIcon />,
    name: "Anchor Bolts",
    desc: "High-strength anchor bolts designed for concrete and structural applications. Available in multiple sizes and grades for heavy-duty industrial use.",
  },
  {
    icon: <TBoltIcon />,
    name: "T Bolts",
    desc: "Premium quality T bolts suitable for machinery, automotive and structural applications. Manufactured for durability and precise fitting.",
  },
  {
    icon: <ScrewIcon />,
    name: "Screws",
    desc: "Wide range including Self Tapping, Machine Screws, Wood Screws. Built for strong grip and long-lasting performance.",
  },
  {
    icon: <NutBoltIcon />,
    name: "Nuts & Bolts",
    desc: "Standard and high tensile nuts & bolts in grades 8.8, 10.9, 12.9. Ideal for industrial, mechanical and construction purposes.",
  },
  {
    icon: <WasherIcon />,
    name: "Washers",
    desc: "Flat washers, spring washers and custom washers for secure fastening and load distribution.",
  },
  {
    icon: <HighTensileIcon />,
    name: "High Tensile Fasteners",
    desc: "Heavy-duty fasteners engineered for high-load structural applications. Perfect for construction, infrastructure and industrial machinery.",
  },
];

function ProductsSection() {
  const ref = useScrollReveal();

  return (
    <section id="products" className="py-24 lg:py-32 relative">
      {/* Subtle top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.32 0.05 252), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 border border-[oklch(0.32_0.05_252)] rounded-full bg-[oklch(0.265_0.065_252/0.3)]">
            <BoltIcon className="w-3.5 h-3.5 text-orange" />
            <span className="text-[oklch(0.68_0.19_42)] text-xs font-display font-bold tracking-widest uppercase">
              Product Range
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-4 tracking-tight">
            Our Products
          </h2>
          <p className="font-body text-[oklch(0.65_0.015_250)] text-lg max-w-2xl mx-auto leading-relaxed">
            We supply a complete range of industrial fasteners for construction,
            engineering and manufacturing industries.
          </p>
        </div>

        {/* Products grid */}
        <div
          ref={ref}
          className="reveal visible grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal-stagger"
        >
          {PRODUCTS.map((product, i) => (
            <article
              key={product.name}
              data-ocid={`products.card.${i + 1}`}
              className="reveal-child reveal visible product-card rounded-2xl p-6 lg:p-7 flex flex-col gap-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.255 0.062 252) 0%, oklch(0.22 0.05 254) 100%)",
                border: "1px solid oklch(0.32 0.05 252)",
              }}
            >
              <div className="flex items-start justify-between">
                <div>{product.icon}</div>
                <div className="w-2 h-2 rounded-full bg-orange opacity-60 mt-2" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2 tracking-tight">
                  {product.name}
                </h3>
                <p className="font-body text-[oklch(0.65_0.015_250)] text-sm leading-relaxed">
                  {product.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
const SERVE_LIST = [
  "Construction Companies",
  "Manufacturing Units",
  "Contractors",
  "Engineering Firms",
  "Industrial Buyers",
];

const STATS = [
  { value: "6+", label: "Product Categories" },
  { value: "PAN", label: "India Supply" },
  { value: "Direct", label: "Manufacturer Sourcing" },
  { value: "B2B", label: "Trusted Partner" },
];

function AboutSection() {
  const ref = useScrollReveal();

  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-24 lg:py-32 relative"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.155 0.038 254) 0%, oklch(0.165 0.045 252) 100%)",
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.32 0.05 252), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 border border-[oklch(0.32_0.05_252)] rounded-full bg-[oklch(0.265_0.065_252/0.3)]">
            <BuildingIcon className="w-3.5 h-3.5 text-orange" />
            <span className="text-[oklch(0.68_0.19_42)] text-xs font-display font-bold tracking-widest uppercase">
              Our Story
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            About Company
          </h2>
        </div>

        <div
          ref={ref}
          className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          {/* Left: text */}
          <div className="space-y-7">
            <p className="font-body text-[oklch(0.72_0.015_250)] text-base sm:text-lg leading-relaxed">
              Fixentra Solutions is a modern B2B industrial fasteners trading
              company committed to delivering{" "}
              <strong className="text-white font-semibold">
                strength, precision and reliability
              </strong>
              . We operate on a smart supply model by sourcing directly from
              trusted manufacturers, ensuring competitive pricing without
              compromising quality.
            </p>
            <p className="font-body text-[oklch(0.72_0.015_250)] text-base sm:text-lg leading-relaxed">
              Our mission is to build strong business relationships by providing
              dependable fastening solutions tailored to industrial
              requirements.
            </p>

            {/* We Serve */}
            <div>
              <h3 className="font-display font-bold text-lg text-white mb-4 tracking-tight flex items-center gap-2">
                <span className="w-6 h-px bg-orange inline-block" />
                We Serve
              </h3>
              <ul className="space-y-3">
                {SERVE_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-body text-[oklch(0.75_0.015_250)] text-base"
                  >
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.68_0.19_42/0.15)] border border-[oklch(0.68_0.19_42/0.4)] flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-3 h-3 text-orange" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: stats */}
          <div className="space-y-6">
            <div
              className="rounded-2xl p-6 lg:p-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.255 0.062 252) 0%, oklch(0.22 0.05 254) 100%)",
                border: "1px solid oklch(0.32 0.05 252)",
              }}
            >
              <div className="grid grid-cols-2 gap-5">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-5 text-center"
                    style={{
                      background: "oklch(0.175 0.042 254)",
                      border: "1px solid oklch(0.32 0.05 252)",
                    }}
                  >
                    <div
                      className="font-display font-black text-3xl mb-1"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.68 0.19 42), oklch(0.75 0.18 55))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="font-body text-xs text-[oklch(0.6_0.015_250)] leading-tight font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative bolt grid */}
            <div
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.04 254) 0%, oklch(0.22 0.055 252) 100%)",
                border: "1px solid oklch(0.32 0.05 252)",
              }}
            >
              <div
                className="hex-pattern absolute inset-0 opacity-30"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <BoltIcon className="w-8 h-8 text-orange mb-3" />
                <p className="font-body text-[oklch(0.62_0.015_250)] text-sm leading-relaxed">
                  With a focus on quality assurance, timely delivery and
                  transparent business practices, Fixentra Solutions stands as a{" "}
                  <strong className="text-white">
                    trusted fastening partner across India
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us Section ────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <FactoryIcon />,
    title: "Direct Manufacturer Sourcing",
    desc: "Straight from manufacturer to you",
  },
  {
    icon: <TagIcon />,
    title: "Competitive Bulk Pricing",
    desc: "Best rates for bulk orders",
  },
  {
    icon: <ShieldCheckIcon />,
    title: "High Quality Assurance",
    desc: "Rigorous quality checks on every product",
  },
  {
    icon: <ZapIcon />,
    title: "Fast Response & Order Processing",
    desc: "Quick quotes and order fulfillment",
  },
  {
    icon: <MapIcon />,
    title: "Pan-India Supply",
    desc: "Delivery across all Indian states",
  },
  {
    icon: <HandshakeIcon />,
    title: "Professional B2B Service",
    desc: "Dedicated support for business clients",
  },
];

function WhyUsSection() {
  const ref = useScrollReveal();

  return (
    <section id="whyus" className="py-24 lg:py-32 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.32 0.05 252), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 border border-[oklch(0.32_0.05_252)] rounded-full bg-[oklch(0.265_0.065_252/0.3)]">
            <StarIcon className="w-3.5 h-3.5 text-orange" />
            <span className="text-[oklch(0.68_0.19_42)] text-xs font-display font-bold tracking-widest uppercase">
              Our Advantage
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            Why Choose Us
          </h2>
        </div>

        {/* Features grid */}
        <div
          ref={ref}
          className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-stagger"
        >
          {FEATURES.map((feat, i) => (
            <div
              key={feat.title}
              data-ocid={`whyus.card.${i + 1}`}
              className="reveal-child reveal visible feature-card rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.195 0.046 253) 0%, oklch(0.175 0.04 254) 100%)",
                border: "1px solid oklch(0.28 0.048 252)",
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-orange flex-shrink-0"
                style={{
                  background: "oklch(0.68 0.19 42 / 0.12)",
                  border: "1px solid oklch(0.68 0.19 42 / 0.25)",
                }}
              >
                {feat.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-white mb-1.5 leading-tight">
                  {feat.title}
                </h3>
                <p className="font-body text-sm text-[oklch(0.6_0.015_250)] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
const PRODUCT_OPTIONS = [
  "Anchor Bolts",
  "T Bolts",
  "Screws",
  "Nuts & Bolts",
  "Washers",
  "High Tensile Fasteners",
  "Other",
];

type SubmitStatus = "idle" | "loading" | "success" | "error";

function ContactSection() {
  const ref = useScrollReveal();
  const { actor } = useActor();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    productInterest: "",
    message: "",
  });
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!actor) {
      setStatus("error");
      setErrorMsg("Connection not ready. Please try again.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      await (actor as Backend).submitEnquiry(
        form.name,
        form.company,
        form.phone,
        form.productInterest,
        form.message,
      );
      setStatus("success");
      setForm({
        name: "",
        company: "",
        phone: "",
        productInterest: "",
        message: "",
      });
    } catch (_err) {
      setStatus("error");
      setErrorMsg(
        "Something went wrong. Please try again or contact us directly.",
      );
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-white placeholder-[oklch(0.45_0.02_250)] font-body text-sm focus:outline-none focus:ring-2 focus:ring-orange transition-all duration-200";
  const inputStyle = {
    background: "oklch(0.175 0.042 254)",
    border: "1px solid oklch(0.32 0.05 252)",
  };
  const inputFocusStyle = "focus:border-orange";

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.155 0.038 254) 0%, oklch(0.14 0.035 254) 100%)",
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.32 0.05 252), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 border border-[oklch(0.32_0.05_252)] rounded-full bg-[oklch(0.265_0.065_252/0.3)]">
            <PhoneIcon className="w-3.5 h-3.5 text-orange" />
            <span className="text-[oklch(0.68_0.19_42)] text-xs font-display font-bold tracking-widest uppercase">
              Get In Touch
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            Contact Us
          </h2>
        </div>

        <div
          ref={ref}
          className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14"
        >
          {/* Left: contact info */}
          <div className="space-y-7">
            <div>
              <h3 className="font-display font-black text-2xl text-white mb-1">
                Fixentra Solutions
              </h3>
              <p className="font-body text-orange font-semibold text-sm tracking-wide uppercase">
                Industrial Fasteners Supplier
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                {
                  icon: <PhoneIcon className="w-5 h-5" />,
                  label: "+91 XXXXX XXXXX",
                },
                {
                  icon: <MailIcon className="w-5 h-5" />,
                  label: "sales@fixentra.com",
                },
                { icon: <MapPinIcon className="w-5 h-5" />, label: "India" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-orange flex-shrink-0"
                    style={{
                      background: "oklch(0.68 0.19 42 / 0.12)",
                      border: "1px solid oklch(0.68 0.19 42 / 0.25)",
                    }}
                  >
                    {icon}
                  </div>
                  <span className="font-body text-[oklch(0.8_0.015_250)] text-base">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Business hours */}
            <div
              className="rounded-xl p-4 flex items-center gap-4"
              style={{
                background: "oklch(0.265 0.065 252 / 0.3)",
                border: "1px solid oklch(0.32 0.05 252)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-orange flex-shrink-0"
                style={{
                  background: "oklch(0.68 0.19 42 / 0.12)",
                  border: "1px solid oklch(0.68 0.19 42 / 0.25)",
                }}
              >
                <ClockIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-body text-[oklch(0.55_0.015_250)] text-xs font-medium uppercase tracking-wide mb-0.5">
                  Business Hours
                </p>
                <p className="font-body text-white text-sm font-semibold">
                  Monday – Saturday | 9:00 AM – 7:00 PM
                </p>
              </div>
            </div>

            {/* WhatsApp button */}
            <a
              data-ocid="contact.whatsapp_button"
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl font-display font-bold text-base text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(22,163,74,0.4)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              }}
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp Now
            </a>
          </div>

          {/* Right: enquiry form */}
          <div
            className="rounded-2xl p-6 lg:p-8"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.22 0.052 252) 0%, oklch(0.195 0.046 254) 100%)",
              border: "1px solid oklch(0.32 0.05 252)",
            }}
          >
            <h3 className="font-display font-bold text-xl text-white mb-6">
              Send an Enquiry
            </h3>

            {status === "success" ? (
              <div
                data-ocid="contact.success_state"
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: "oklch(0.55 0.15 145 / 0.15)",
                    border: "2px solid oklch(0.55 0.15 145 / 0.4)",
                  }}
                >
                  <CheckIcon className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="font-display font-bold text-xl text-white">
                  Enquiry Sent!
                </h4>
                <p className="font-body text-[oklch(0.65_0.015_250)] text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 px-6 py-2.5 bg-orange text-white font-display font-semibold text-sm rounded-xl hover:bg-orange-hover transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-body text-xs font-medium text-[oklch(0.65_0.015_250)] mb-1.5 uppercase tracking-wide"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    data-ocid="contact.name_input"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`${inputClass} ${inputFocusStyle}`}
                    style={inputStyle}
                  />
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-body text-xs font-medium text-[oklch(0.65_0.015_250)] mb-1.5 uppercase tracking-wide"
                  >
                    Company *
                  </label>
                  <input
                    id="contact-company"
                    data-ocid="contact.company_input"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className={`${inputClass} ${inputFocusStyle}`}
                    style={inputStyle}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-body text-xs font-medium text-[oklch(0.65_0.015_250)] mb-1.5 uppercase tracking-wide"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    data-ocid="contact.phone_input"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={`${inputClass} ${inputFocusStyle}`}
                    style={inputStyle}
                  />
                </div>

                {/* Product Interest */}
                <div>
                  <label
                    htmlFor="contact-product"
                    className="block font-body text-xs font-medium text-[oklch(0.65_0.015_250)] mb-1.5 uppercase tracking-wide"
                  >
                    Product Interest *
                  </label>
                  <select
                    id="contact-product"
                    data-ocid="contact.product_select"
                    name="productInterest"
                    required
                    value={form.productInterest}
                    onChange={handleChange}
                    className={`${inputClass} ${inputFocusStyle} cursor-pointer`}
                    style={inputStyle}
                  >
                    <option value="" disabled>
                      Select a product
                    </option>
                    {PRODUCT_OPTIONS.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        style={{ background: "oklch(0.175 0.042 254)" }}
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-xs font-medium text-[oklch(0.65_0.015_250)] mb-1.5 uppercase tracking-wide"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    data-ocid="contact.message_textarea"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your requirements, quantities needed, etc."
                    className={`${inputClass} ${inputFocusStyle} resize-none`}
                    style={inputStyle}
                  />
                </div>

                {/* Error state */}
                {status === "error" && (
                  <div
                    data-ocid="contact.error_state"
                    className="rounded-xl px-4 py-3 flex items-start gap-3"
                    style={{
                      background: "oklch(0.577 0.245 27.325 / 0.12)",
                      border: "1px solid oklch(0.577 0.245 27.325 / 0.4)",
                    }}
                  >
                    <span className="text-red-400 font-body text-sm leading-relaxed">
                      {errorMsg}
                    </span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-orange text-white font-display font-bold text-base rounded-xl hover:bg-orange-hover transition-all duration-200 hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.22_0.052_252)]"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderIcon className="w-5 h-5" />
                      <span data-ocid="contact.loading_state">
                        Sending Enquiry...
                      </span>
                    </>
                  ) : (
                    <>
                      <BoltIcon className="w-5 h-5" />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-12 lg:py-16"
      style={{
        background: "oklch(0.13 0.035 254)",
        borderTop: "1px solid oklch(0.22 0.045 252)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded-lg p-1"
            aria-label="Fixentra Solutions — scroll to top"
          >
            <div className="w-9 h-9 rounded-lg bg-orange flex items-center justify-center group-hover:scale-105 transition-transform">
              <BoltIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-white tracking-tight">
                Fixentra Solutions
              </span>
              <span className="font-body text-xs text-[oklch(0.55_0.015_250)] tracking-wide">
                Precision Fastening Solutions.
              </span>
            </div>
          </button>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-2">
            {[
              {
                id: "products",
                label: "Products",
                ocid: "footer.products_link",
              },
              { id: "about", label: "About", ocid: "footer.about_link" },
              { id: "contact", label: "Contact", ocid: "footer.contact_link" },
            ].map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={link.ocid}
                onClick={() => scrollTo(link.id)}
                className="px-4 py-2 text-sm font-body font-medium text-[oklch(0.55_0.015_250)] hover:text-white transition-colors rounded-lg hover:bg-[oklch(0.22_0.045_252)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Separator */}
          <div
            className="w-full max-w-md h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.28 0.048 252), transparent)",
            }}
            aria-hidden="true"
          />

          {/* Copyright */}
          <div className="text-center space-y-1">
            <p className="font-body text-sm text-[oklch(0.45_0.015_250)]">
              © {year} Fixentra Solutions. All Rights Reserved.
            </p>
            <p className="font-body text-xs text-[oklch(0.38_0.012_250)]">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[oklch(0.65_0.015_250)] transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  // Global scroll reveal for all .reveal elements not handled by section hooks
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );

    for (const el of document.querySelectorAll(".reveal")) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen font-body"
      style={{ background: "oklch(0.155 0.038 254)" }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
