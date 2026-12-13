import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import SiteImage from "@/components/SiteImage";
import { CONTACT, SERVICES, SITE } from "@/lib/siteData";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link href="/" aria-label="SIBOC home">
            <SiteImage src={SITE.logo} width={164} height={50} alt="" sizes="164px" />
          </Link>
          <p>Serving Staten Island’s small business community since 1980.</p>
          <div className="social-links">
            <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <ArrowUpRight size={15} aria-hidden />
            </a>
            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer">
              Facebook <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
        <nav aria-label="Explore SIBOC">
          <h2>Explore</h2>
          <Link href="/about">About SIBOC</Link>
          <Link href="/staff">Our team</Link>
          <Link href="/client-testimonials">Client stories</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/events">Events</Link>
          <Link href="/donate">Donate</Link>
        </nav>
        <nav aria-label="Footer services">
          <h2>Services</h2>
          <Link href="/services">All services</Link>
          {SERVICES.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <nav aria-label="Footer contact">
          <h2>Get in touch</h2>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}>
            <MapPin size={17} aria-hidden />{CONTACT.address}
          </a>
          <a href={CONTACT.phoneHref}><Phone size={17} aria-hidden />{CONTACT.phone}</a>
          <a href={CONTACT.emailHref}><Mail size={17} aria-hidden />{CONTACT.email}</a>
          <Link className="text-link" href="/contact">Contact SIBOC</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
        <Link href="/contact">Accessibility feedback</Link>
        <a href="https://www.novusnyc.org" target="_blank" rel="noopener noreferrer">Made by Novus</a>
      </div>
    </footer>
  );
}
