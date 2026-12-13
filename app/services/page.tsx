import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import { SERVICES, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Free Small Business Services | SIBOC",
  description: "Free SIBOC services include counseling, business plans, financial literacy, seminars, webinars, training, M/WBE assistance, contracting support, and commercial revitalization.",
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero title="Free business services" subtitle="Get personal guidance on starting a business, finding funding, or applying for certification." image={SITE.images.reginaPabon} imagePosition="center 15%" />

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">Programs</p>
          <h2>Find the right support</h2>
          <p>All services are free. SIBOC offers one-on-one counseling, business plan development, financial literacy, seminars, webinars, entrepreneurship training, M/WBE certification assistance, contracting assistance, and related business and workforce support.</p>
          <p>Choose a program to request help, or <Link href="/contact">ask our team</Link> where to start.</p>
        </div>
        <div className="card-grid">
          {SERVICES.slice(0, 3).map((service) => (
            <Link className="card media-card" key={service.href} href={service.href}>
              <SiteImage src={service.image} alt="" />
              <div>
                <h3>{service.label}</h3>
                <p>{service.description}</p>
                <span className="text-link">Explore program</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section muted-band" id="commercial-revitalization">
        <div className="container content-grid">
          <div>
            <p className="eyebrow">Commercial Revitalization</p>
            <h2>Support for local shopping districts</h2>
          </div>
          <div className="prose">
            <p>SIBOC works with small businesses and community members to promote the vitality of Staten Island town centers.</p>
            <p>SIBOC administers and founded the first Business Improvement District on Staten Island, the Forest Avenue BID. It also supports businesses within the Castleton Avenue Commercial Corridor and conducts Forest Avenue West BID exploration work.</p>
            <div className="action-row">
              <Link href="/projects" className="button primary">View projects</Link>
              <Link href="/forest-avenue-bid" className="button secondary">Forest Avenue BID</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
