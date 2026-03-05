import Link from "next/link";
import Button from "@/components/ui/Button";

/** Navigation link definition. */
interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isActive?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: "Product", href: "#", hasDropdown: true, isActive: true },
  { label: "Template", href: "#", hasDropdown: true },
  { label: "Blog", href: "#" },
  { label: "Pricing", href: "#" },
];

export default function Navbar() {
  return (
    <nav
      className="flex items-center justify-between py-6"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <Link href="/" className="text-xl font-semibold text-black">
        BWFC
      </Link>

      {/* Desktop Links */}
      <ul className="hidden lg:flex items-center gap-8 text-foreground">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`hover:opacity-70 transition-opacity ${link.isActive ? "text-primary" : ""
                }`}
              {...(link.hasDropdown
                ? { "aria-haspopup": "true", "aria-expanded": "false" }
                : {})}
            >
              {link.label}
              {link.hasDropdown && " ▾"}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
          Sign In
        </Button>
        <Button variant="primary" size="sm">
          Start Free
        </Button>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2"
          aria-label="Open menu"
          type="button"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}