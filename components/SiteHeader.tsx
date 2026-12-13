"use client";

import { ArrowUpRight, ChevronDown, Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SiteImage from "@/components/SiteImage";
import { NAV, SITE } from "@/lib/siteData";

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const currentPathname = pathname.replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(href: string) {
    const cleanHref = href.includes("#") ? href.split("#")[0] : href;
    if (cleanHref === "/") return currentPathname === "/";
    return currentPathname === cleanHref || currentPathname.startsWith(`${cleanHref}/`);
  }

  useEffect(() => {
    setOpen(false);
    setDropdown("");
  }, [currentPathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1000px)");
    function closeMenus() {
      setOpen(false);
      setDropdown("");
    }
    desktop.addEventListener("change", closeMenus);
    return () => desktop.removeEventListener("change", closeMenus);
  }, []);

  useEffect(() => {
    if (!dropdown) return;
    function closeOutside(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setDropdown("");
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      setDropdown("");
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [dropdown]);

  useEffect(() => {
    if (!open) return;

    const menu = mobileMenuRef.current;
    const mobileButton = mobileButtonRef.current;
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    background.forEach((element) => {
      element.inert = true;
    });

    const timer = window.setTimeout(() => {
      menu?.querySelector<HTMLElement>("a[href]")?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menu) return;

      const menuItems = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')
      );
      const focusable = mobileButton ? [mobileButton, ...menuItems] : menuItems;
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
      background.forEach((element) => {
        element.inert = false;
      });
      mobileButton?.focus();
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header" data-scrolled={scrolled || open}>
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="light-wordmark" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="-.6 0 0 0 1  0 -.4 0 0 1.08  0 -1 0 0 1.2  0 0 0 1 0" />
          </filter>
        </svg>
        <div className="container nav-shell">
          <Link href="/" className="brand" aria-label="SIBOC home" onClick={() => setOpen(false)}>
            <SiteImage src={SITE.logo} width={164} height={50} alt="" priority sizes="164px" />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation" ref={navRef}>
            {NAV.map((item) => {
              if ("cta" in item) return null;
              const current = isActive(item.href);
              if (!("children" in item)) {
                return (
                  <Link key={item.href} className="nav-link" href={item.href} aria-current={current ? "page" : undefined}>
                    {item.label}
                  </Link>
                );
              }

              const expanded = dropdown === item.href;
              const active = current || item.children.some((child) => isActive(child.href));
              return (
                <div key={item.href} className="nav-group"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setDropdown("");
                  }}
                >
                  <button
                    type="button"
                    className={active ? "nav-link active" : "nav-link"}
                    aria-expanded={expanded}
                    aria-controls={item.label}
                    onClick={() => setDropdown(expanded ? "" : item.href)}
                  >
                    {item.label}<ChevronDown size={15} aria-hidden />
                  </button>
                  <div className="submenu" id={item.label} hidden={!expanded}>
                    {item.href === "/projects" && <Link href={item.href} onClick={() => setDropdown("")}>All projects</Link>}
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} onClick={() => setDropdown("")}>
                        {child.label}<ArrowUpRight size={16} aria-hidden />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link href="/donate" className="button donate" onClick={() => setOpen(false)}>
              <Heart size={18} aria-hidden /> Donate
            </Link>
            <button
              ref={mobileButtonRef}
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <nav
        ref={mobileMenuRef}
        id="mobile-navigation"
        className={`mobile-nav${open ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
      >
        <div className="container mobile-nav-inner">
          {NAV.map((item) => (
            <div key={item.href} className="mobile-nav-group">
              <Link
                href={item.href}
                className={`mobile-nav-link${"cta" in item && item.cta ? " mobile-cta" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
              {"children" in item && item.children ? (
                <div className="mobile-subnav">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} onClick={() => setOpen(false)}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}
