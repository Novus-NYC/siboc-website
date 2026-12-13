import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import { SITE, STAFF_BOARD, STAFF_TEAM } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Staff / Team | SIBOC",
  description: "Meet SIBOC staff and view the Staten Island Business Outreach Center Board of Directors.",
};

export default function StaffPage() {
  return (
    <main id="main-content">
      <PageHero title="Our team" parent="About" subtitle="Meet the people behind our small business programs and neighborhood projects." image={SITE.images.about} imagePosition="center 68%" />

      <section className="section container" id="team">
        <div className="staff-grid">
          {STAFF_TEAM.map((member) => (
            <article className="staff-card" key={`${member.name}-${member.role}`}>
              <SiteImage src={member.image} alt={`${member.name}, ${member.role}`} />
              <div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section muted-band" id="board">
        <div className="container content-grid">
          <div>
            <SiteImage className="rounded-image" src={SITE.images.board} alt="SIBOC Board of Directors group photo" sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
          <div>
            <h2>Board of Directors</h2>
            <div className="directory-grid compact">
              {STAFF_BOARD.map((member) => (
                <article className="directory-card" key={member.name}>
                  <h3>{member.name}</h3>
                  {member.role ? <p>{member.role}</p> : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
