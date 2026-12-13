import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import EventGallery from "@/components/EventGallery";
import { BREAKFAST_2025, GOOGLE_CALENDAR_EMBED, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Events | SIBOC",
  description: "View SIBOC upcoming events through the calendar and past events including the SIBOC Empowerment Breakfast 2025.",
};

export default function EventsPage() {
  return (
    <main id="main-content">
      <PageHero title="Events" subtitle="Join a workshop, meet local business owners, or revisit a past celebration." image="/images/siboc-empowerment-14.jpg" />

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">Upcoming Events</p>
          <h2>Calendar</h2>
          <a className="text-link" href={GOOGLE_CALENDAR_EMBED} target="_blank" rel="noopener noreferrer">Open calendar in a new tab</a>
        </div>
        <div className="calendar-frame">
          <iframe
            src={GOOGLE_CALENDAR_EMBED}
            title="SIBOC events calendar"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section muted-band">
        <div className="container event-detail">
          <div>
            <p className="eyebrow">Past Event</p>
            <h2>{BREAKFAST_2025.name}</h2>
            <p><strong>Date:</strong> {BREAKFAST_2025.date}</p>
            <p><strong>Venue:</strong> {BREAKFAST_2025.venue}</p>
          </div>
          <SiteImage src={SITE.images.events} alt="SIBOC Empowerment Breakfast attendees" sizes="(max-width: 960px) 100vw, 50vw" />
        </div>
      </section>

      <section className="section container event-lists">
        <article>
          <h2>Honorees</h2>
          <ul className="check-list">
            {BREAKFAST_2025.honorees.map((honoree) => (
              <li key={honoree}>{honoree}</li>
            ))}
          </ul>
        </article>
        <article>
          <h2>Sponsors</h2>
          <ul className="check-list">
            {BREAKFAST_2025.sponsors.map((sponsor) => (
              <li key={sponsor}>{sponsor}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section muted-band">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Event Photos</p>
            <h2>Empowerment Breakfast gallery</h2>
          </div>
          <EventGallery />
        </div>
      </section>
    </main>
  );
}
