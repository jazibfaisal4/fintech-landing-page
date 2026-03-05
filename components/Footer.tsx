import Link from "next/link";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Pricing", href: "#" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Invoicing Platform", href: "#" },
      { label: "Accounting Platform", href: "#" },
      { label: "Create Proposal", href: "#" },
      { label: "Contracts", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Proposal Template", href: "#" },
      { label: "Invoice Template", href: "#" },
      { label: "Tutorial", href: "#" },
      { label: "How to write a contract", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg text-white">
      {/* Main Footer */}
      <div className="max-w-[1200px] mx-auto px-6 py-16 flex flex-col md:flex-row justify-between gap-12">
        {/* Brand */}
        <div className="max-w-[320px]">
          <Link href="/" className="font-semibold text-lg block mb-4">
            BWFC
          </Link>
          <p className="text-muted-light text-sm leading-relaxed">
            Yet bed any for travelling assistance indulgence unpleasing. Not
            thoughts all exercise blessing. Indulgence way everything joy
            alteration boisterous the attachment.
          </p>
        </div>

        {/* Link Columns */}
        <div className="flex flex-wrap gap-12 lg:gap-20">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-light hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-light">
          <p>
            © {new Date().getFullYear()} AR Shakir. All rights reserved —{" "}
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>{" "}
            —{" "}
            <Link href="#" className="hover:text-white">
              Terms of Services
            </Link>
          </p>
          <p>Supported by Microsoft Startup</p>
        </div>
      </div>
    </footer>
  );
}