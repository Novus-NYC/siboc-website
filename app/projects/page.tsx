import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import { PROJECTS, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Commercial Revitalization Projects | SIBOC",
  description: "SIBOC commercial revitalization projects include the West Brighton CDNA, Forest Avenue West BID exploration, and Forest Avenue BID management.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHero title="Neighborhood projects" subtitle="Working with merchants and residents to strengthen local shopping districts." image={SITE.images.hero} imagePosition="center 36%" />

      <section className="section container lead-project" id="west-brighton-cdna">
        <div>
          <p className="eyebrow">Current initiative</p>
          <h2>West Brighton Commercial District Needs Assessment</h2>
          <p>In partnership with NYC Small Business Services, SIBOC is conducting a Commercial District Needs Assessment (CDNA) in the West Brighton neighborhood of Staten Island.</p>
          <p>This study is looking specifically at the Castleton Avenue and Forest Avenue business corridors.</p>
          <div className="action-row">
            <a href={SITE.external.westBrightonSurvey} className="button primary" target="_blank" rel="noopener noreferrer">Take the West Brighton survey</a>
          </div>
        </div>
        <aside className="card">
          <h3>The CDNA examines</h3>
          <ul className="check-list">
            <li>Business landscape and consumer characteristics</li>
            <li>Physical environment and streetscape conditions</li>
            <li>Storefront and retail mix</li>
            <li>Merchant surveys and shopper/consumer surveys</li>
            <li>Neighborhood identity and revitalization recommendations</li>
          </ul>
        </aside>
      </section>

      <section className="section muted-band">
        <div className="container content-grid">
          <h2>How the assessment helps</h2>
          <div className="prose">
            <p>Local organizations visit merchants door to door, survey shoppers, and document street conditions to learn what makes each neighborhood unique and where it needs support.</p>
            <p>The findings guide recommendations for merchant organizing, public programs, district marketing, street improvements, and business services. Neighborhood 360 Grants, Avenue NYC grants, and other organizations can fund these improvements.</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">More projects</p>
          <h2>Along Forest Avenue</h2>
        </div>
        <div className="card-grid">
          {PROJECTS.slice(1).map((project) => (
            <article className={`card media-card project-media-card image-${project.imageFit}`} key={project.href}>
              <SiteImage src={project.image} alt="" style={{ objectPosition: project.imagePosition }} />
              <div>
                <h3>{project.label}</h3>
                <p>{project.description}</p>
                <Link href={project.href} className="text-link">View project</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
