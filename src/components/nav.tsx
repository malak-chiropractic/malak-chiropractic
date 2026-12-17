import { Monogram, Words } from "./brand";

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/why-chiropractic", label: "Why Chiropractic" },
  { href: "/services", label: "Services" },
  { href: "/education/spine", label: "Know Your Spine" },
  { href: "/fees", label: "Fees" },
  { href: "/education", label: "Patient Education" },
  { href: "/practitioners", label: "For Practitioners" },
  { href: "/contact", label: "Contact" },
];

/** Extra links shown in the footer only. */
export const FOOTER_EXTRA = [
  { href: "/new-patients", label: "New Patients" },
  { href: "/for-gps", label: "For GPs" },
  { href: "/conditions", label: "Conditions" },
  { href: "/the-backbone", label: "The Backbone" },
  { href: "/products", label: "Products" },
  { href: "/faq", label: "FAQ" },
];


/** Header/footer logo: the interlocked MC monogram with the MALAK / CHIROPRACTIC words. */
export function Wordmark({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Monogram tone={tone} className="h-12 w-auto" title="" />
      <Words tone={tone} stacked={false} className="hidden h-[0.95rem] w-auto sm:block" />
      <span className="sr-only">Malak Chiropractic</span>
    </span>
  );
}

