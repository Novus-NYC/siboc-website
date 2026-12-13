import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import HarborWaves from "@/components/HarborWaves";
import SiteImage from "@/components/SiteImage";
import { PROJECTS, SITE, TESTIMONIALS } from "@/lib/siteData";
import "./home.css";

export const metadata: Metadata = {
  title: "SIBOC | Staten Island Business Outreach Center",
  description: SITE.description,
};

const services = [
  { title: "Business counseling", detail: "Talk through your plans, permits, marketing, or funding options with an advisor.", href: "/womens-business-center" },
  { title: "Entrepreneur training", detail: "Learn how to register a business, build a plan, and manage your finances.", href: "/entrepreneurial-assistance-center" },
  { title: "M/WBE certification", detail: "Get help applying for certification and finding city contracting opportunities.", href: "/m-wbe-certification" },
  { title: "Neighborhood support", detail: "Work with other merchants to strengthen your local shopping district.", href: "/services#commercial-revitalization" },
];

export default function HomePage() {
  const client = TESTIMONIALS[1];
  return (
    <main id="main-content">
      <section className="home-hero dark">
        {/* Johnny Lam, via Wikimedia Commons (CC0). */}
        <SiteImage className="bridge-photo" src="/images/verrazzano-narrows.jpg" alt="" width={1280} height={848} sizes="100vw" priority />
        <HarborWaves />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{SITE.fullName}</p>
            <h1>Helping small<br />businesses <span>thrive.</span></h1>
            <p className="hero-description">
              Free counseling, training, and resources for Staten Island entrepreneurs, from your first idea to your next storefront.
            </p>
            <div className="action-row">
              <Link href="/contact" className="button primary">Get free help <ArrowUpRight size={20} aria-hidden /></Link>
              <a href="#services" className="button secondary">Explore services <ArrowDown size={18} aria-hidden /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-points" aria-label="About our services">
        <div className="container trust-points-grid">
          <p><strong>Since 1980</strong><span>Serving Staten Island</span></p>
          <p><strong>All services are free</strong><span>For local entrepreneurs</span></p>
          <p><strong>Women’s Business Center</strong><span>Welcoming all entrepreneurs</span></p>
          <p><strong>SBA partner</strong><span>U.S. Small Business Administration</span></p>
        </div>
      </section>

      <section className="container home-services" id="services">
        <div className="home-heading">
          <div>
            <p className="eyebrow">Our services</p>
            <h2>How we can help</h2>
          </div>
          <Link href="/services" className="text-link">View all services</Link>
        </div>
        <div className="service-links">
          {services.map(({ title, detail, href }) => (
            <Link href={href} key={href}>
              <h3>{title}</h3>
              <p>{detail}</p>
              <span className="service-more">Learn more <ArrowUpRight size={17} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="local-story dark">
        <div className="container">
          <div className="local-story-photo">
            <SiteImage src="/images/siboc-empowerment-1.jpg" alt="SIBOC community members at the Empowerment Breakfast" sizes="(max-width: 760px) 100vw, 45vw" />
          </div>
          <div>
            <p className="eyebrow">About SIBOC</p>
            <h2>Part of the neighborhood <em>since 1980.</em></h2>
            <p>We’re a Staten Island nonprofit and a partner of the U.S. Small Business Administration. Through our Women’s Business Center and other programs, we offer free support to local entrepreneurs.</p>
            <Link href="/about" className="button secondary">Get to know us <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="section container client-voice">
        <p className="eyebrow">Client stories</p>
        <blockquote>
          <p>“It&apos;s wonderful to be working with people who truly care about our small businesses.”</p>
          <footer><strong>{client.person}</strong> {client.business}</footer>
        </blockquote>
        <Link href="/client-testimonials" className="text-link">Read client stories</Link>
      </section>

      <section className="section muted-band">
        <div className="container neighborhood">
          <div>
            <p className="eyebrow">Neighborhood projects</p>
            <h2>Along Forest and Castleton Avenues</h2>
            <p>See how local merchants and residents are shaping the future of Staten Island’s shopping districts.</p>
          </div>
          <div>
            {PROJECTS.map((project) => (
              <Link href={project.href} key={project.href}>{project.label}<ArrowUpRight size={24} aria-hidden /></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container calendar-link">
        <CalendarDays size={40} strokeWidth={1.5} aria-hidden />
        <h2>Workshops &amp; community events</h2>
        <Link href="/events" className="button secondary">View calendar <ArrowRight size={18} aria-hidden /></Link>
      </section>

      <section className="section dark final-cta">
        <div className="container">
          <h2>Let’s talk about <em>your business.</em></h2>
          <p>Tell us what you’re working on and we’ll help you find the right program.</p>
          <div className="action-row">
            <Link href="/contact" className="button primary">Get free help <ArrowUpRight size={20} aria-hidden /></Link>
            <Link href="/donate" className="button secondary">Support SIBOC</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
