import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProgramContactForm from "@/components/ProgramContactForm";
import { MWBE_BENEFITS, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "M/WBE Certification Assistance | SIBOC",
  description: "Free SIBOC assistance for NYC M/WBE certification, city contracting information, bid access, networking, courses, and consultation.",
};

export default function MwbePage() {
  return (
    <main id="main-content">
      <PageHero parent="Services" title="M/WBE certification" subtitle="Free application support for minority- and women-owned businesses." image={SITE.images.mwbe} />

      <section className="section container content-grid">
        <div>
          <p className="eyebrow">Free certification support</p>
          <h2>Learn how to sell to New York City.</h2>
        </div>
        <div className="prose">
          <p>Our team can walk you through the City’s Minority and Women-owned Business Enterprise (M/WBE) certification process and help you understand how to bid on government contracts.</p>
          <p>The 2025 M/WBE Leadership Association brings together community organizations selected by the New York City Council to serve minority- and women-owned businesses in partnership with the NYC Department of Small Business Services.</p>
          <div className="action-row">
            <a href="#program-inquiry" className="button primary">Request free help</a>
            <a href={SITE.external.nycMwbe} className="button secondary" target="_blank" rel="noopener noreferrer">NYC certification guide</a>
          </div>
        </div>
      </section>

      <section className="section muted-band">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Certification benefits</p>
            <h2>What certification can offer</h2>
          </div>
          <div className="offer-grid">
            {MWBE_BENEFITS.map((benefit) => (
              <article className="offer-card" key={benefit}>{benefit}</article>
            ))}
          </div>
        </div>
      </section>

      <div id="program-inquiry">
        <ProgramContactForm program="M/WBE Certification" />
      </div>
    </main>
  );
}
