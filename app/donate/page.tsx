import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import { CONTACT, DONATION, SITE } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Donate to SIBOC | Support Staten Island Small Businesses",
  description: "Donate to SIBOC by mail or online via PayPal to support Staten Island small businesses and neighborhood resources.",
};

export default function DonatePage() {
  return (
    <main id="main-content">
      <PageHero title="Donate to SIBOC" subtitle="Help keep counseling, training, and neighborhood programs free for Staten Island businesses." image={SITE.images.donate} />

      <section className="section container donate-layout">
        <article className="panel stack">
          <div>
            <p className="eyebrow">Donate online</p>
            <h2>Give with PayPal</h2>
            <p>Your gift helps local entrepreneurs get the resources they need to start and grow a business.</p>
            <a className="paypal-button" href={SITE.external.paypal} target="_blank" rel="noopener noreferrer">
              Donate with PayPal
            </a>
          </div>
          <div className="qr-row">
            <SiteImage src={SITE.images.donateQr} alt="SIBOC PayPal donation QR code" width={128} height={128} sizes="110px" />
            <p>Scan to open the donation page on your phone.</p>
          </div>
        </article>

        <article className="panel stack">
          <div>
            <p className="eyebrow">Donate by mail</p>
            <h2>Mail a check</h2>
            <p>Make your check payable to <strong>{DONATION.payableTo}</strong>.</p>
            <address>{DONATION.mailAddress}</address>
            <p>Please call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a> to confirm the mailing address before sending a check.</p>
          </div>
          <p className="fine-print">{DONATION.taxText}</p>
        </article>
      </section>
    </main>
  );
}
