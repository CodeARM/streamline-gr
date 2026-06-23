"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/quiz", label: "Intake Quiz" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-navy/10">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-fraunces text-lg font-semibold tracking-tight">
          Streamline{" "}
          <span className="text-amber-brand">GR</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm transition-colors duration-150 ${
                pathname === link.href
                  ? "text-navy font-medium bg-navy/5"
                  : "text-navy/60 hover:text-navy hover:bg-navy/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="btn-primary">
          Get started
        </Link>
      </nav>
    </header>
  );
}
