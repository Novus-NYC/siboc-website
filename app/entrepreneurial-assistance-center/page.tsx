import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProgramContactForm from "@/components/ProgramContactForm";
import { EAC_FEATURES, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Entrepreneur Assistance Center | SIBOC",
  description: "SIBOC EAC offers 8- and 10-week programming, a 60-hour business plan course, registration assistance, marketing, capital access, procurement support, and M/WBE help.",
};

export default function EacPage() {
  return (
    <main id="main-content">
      <PageHero parent="Services" title="Entrepreneur Assistance Center" subtitle="Training and technical assistance for new and early-stage businesses." image={SITE.images.eac} />

      <section className="section container content-grid">
        <div>
          <p className="eyebrow">EAC</p>
          <h2>Build your first business plan.</h2>
        </div>
        <div className="prose">
          <p>Whether you’re testing an idea, strengthening an early-stage business, or planning to expand, the Entrepreneur Assistance Center (EAC) can help you evaluate costs, register your business, and develop a marketing strategy.</p>
          <p>Our 8- and 10-week programs give you time to work on your business with guidance from our team.</p>
          <div className="action-row">
            <a href="#program-inquiry" className="button primary">Request free help</a>
            <a href={SITE.external.eac} className="button secondary" target="_blank" rel="noopener noreferrer">EAC directory</a>
          </div>
        </div>
      </section>

      <section className="section muted-band">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Program features</p>
            <h2>What the Staten Island EAC offers.</h2>
          </div>
          <div className="offer-grid">
            {EAC_FEATURES.map((feature) => (
              <article className="offer-card" key={feature}>{feature}</article>
            ))}
          </div>
        </div>
      </section>

      <div id="program-inquiry">
        <ProgramContactForm program="Entrepreneur Assistance Center (EAC)" />
      </div>
    </main>
  );
}
