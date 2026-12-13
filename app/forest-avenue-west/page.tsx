import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import { FOREST_WEST_COMMITTEE, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Forest Avenue West | SIBOC",
  description: "Forest Avenue West BID exploration, steering committee, and ways to get involved with SIBOC.",
};

export default function ForestAvenueWestPage() {
  return (
    <main id="main-content">
      <PageHero parent="Projects" title="Forest Avenue West" subtitle="Exploring a new Business Improvement District on Forest Avenue." image={SITE.images.forestWest} />

      <section className="section container content-grid">
        <div>
          <p className="eyebrow">BID exploration</p>
          <h2>Help shape the district.</h2>
        </div>
        <div className="prose">
          <p>SIBOC is working with the community to explore forming a Business Improvement District (BID) along Forest Avenue West, from Manor Road to Willowbrook Road.</p>
          <p>Forming a BID takes several steps. Contact us to share your ideas or find out how to participate.</p>
          <div className="action-row">
            <Link href="/contact" className="button primary">Get Involved</Link>
            <Link href="/events" className="button secondary">View Events</Link>
          </div>
        </div>
      </section>

      <section className="section muted-band">
        <div className="container content-grid">
          <div>
            <SiteImage className="rounded-image logo-image" src={SITE.images.forestWestLogo} alt="Forest Avenue West logo" sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
          <div className="prose">
            <p className="eyebrow">Steering Committee</p>
            <h2>Who’s involved?</h2>
            <p>Local business owners, property owners, and community partners serve on the Forest West Steering Committee. Members take on several roles.</p>
            <ul className="check-list">
              <li>Review updates on the formation process</li>
              <li>Give regular feedback</li>
              <li>Build new partnerships</li>
              <li>Coordinate resources for BID exploration and formation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">Committee members</p>
          <h2>Forest Avenue West Steering Committee</h2>
        </div>
        <div className="directory-grid">
          {FOREST_WEST_COMMITTEE.map((member) => (
            <article className="directory-card" key={member.name}>
              <h3>{member.name}</h3>
              <p>{member.affiliation}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
