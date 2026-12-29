"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const products = [
  { href: "/tools/privacy", label: "Privacy Policy Checker", note: "What a policy covers and may be missing" },
  { href: "/tools/cookie-scanner", label: "Cookie Scanner", note: "Banners, choices and tracking tags" },
  { href: "/tools/accessibility", label: "Accessibility Checker", note: "Labels, alt text and page structure" },
  { href: "/tools/app-age-signals", label: "App Age Law Checker", note: "California's rules for iOS and Android" },
  { href: "/tools/google-play-target-audience", label: "Google Play Target Audience", note: "Age groups, COPPA and AI chat rules" },
  { href: "/tools/social-media-disclosures", label: "FTC Social Media Checker", note: "Ad and AI disclosures in posts" }
];

const navItems = [
  { href: "/mcp", label: "For Agents" },
  { href: "/blog", label: "Blog" }
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsButtonRef = useRef<HTMLButtonElement | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen && !isProductsOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!navContainerRef.current) {
        return;
      }

      const target = event.target;

      if (target instanceof Node && !navContainerRef.current.contains(target)) {
        closeMenu();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // Don't leave keyboard focus on a link that just disappeared.
        if (isProductsOpen) {
          setIsProductsOpen(false);
          productsButtonRef.current?.focus();
          return;
        }
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen, isProductsOpen]);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            <span className="brand-mark-outer">O</span>
            <span className="brand-mark-inner" />
          </span>
          <span>Olite</span>
        </Link>
        <div className="site-header-nav" ref={navContainerRef}>
          <button
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="nav-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
          </button>
          <nav
            aria-label="Primary"
            className={`nav-links${isMenuOpen ? " is-open" : ""}`}
            id="primary-navigation"
          >
            <div
              className="nav-group"
              onBlur={(event) => {
                // Closes when tabbing past the last link. A click on empty space has no new focus target.
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                  setIsProductsOpen(false);
                }
              }}
            >
              <button
                aria-controls="products-menu"
                aria-expanded={isProductsOpen}
                className="nav-link nav-group-button"
                onClick={() => setIsProductsOpen((open) => !open)}
                ref={productsButtonRef}
                type="button"
              >
                Products
                <svg aria-hidden="true" className="nav-chevron" fill="none" height="12" viewBox="0 0 12 12" width="12">
                  <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                </svg>
              </button>
              <ul className="nav-menu" hidden={!isProductsOpen} id="products-menu">
                {products.map((item) => (
                  <li key={item.href}>
                    <Link className="nav-menu-link" href={item.href} onClick={closeMenu}>
                      <span>{item.label}</span>
                      <span className="nav-menu-note">{item.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {navItems.map((item) => (
              <Link className="nav-link" href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}