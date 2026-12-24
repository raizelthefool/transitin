"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SiteBrand from "@/components/site-brand";
import SiteSearch from "@/components/site-search";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Routes", href: "/routes" },
  { label: "Explore Places", href: "/explore" },
  { label: "AI Guide", href: "/guide" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <SiteBrand />

        <nav className="site-nav" aria-label="Navigasi utama">
          {navigation.map(({ label, href }) => {
            const isActive =
              href === "/"
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                className={`site-nav-link${isActive ? " is-active" : ""}`}
                href={href}
                aria-current={isActive ? "page" : undefined}
                key={href}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header-actions">
          <SiteSearch />
          <Link
            className={`site-tracker-link${pathname.startsWith("/tracking") ? " is-active" : ""}`}
            href="/tracking"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="16" height="13" rx="3" />
              <path d="M7 8h10v5H7zM8 18v2M16 18v2M8 15h.01M16 15h.01" />
            </svg>
            <span>Bus Tracker</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
