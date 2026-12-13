import { ChevronRight } from "lucide-react";
import Link from "next/link";
import SiteImage from "@/components/SiteImage";
import { SITE } from "@/lib/siteData";
import "./pages.css";

interface PageHeroProps {
  title: string;
  subtitle: string;
  image?: string;
  imagePosition?: string;
  parent?: "Services" | "Projects" | "About";
}

export default function PageHero({ title, subtitle, image = SITE.images.page, imagePosition, parent }: PageHeroProps) {
  return (
    <section className="page-hero dark">
      <div className="page-photo">
        <SiteImage src={image} style={{ objectPosition: imagePosition ?? "center 35%" }} alt="" priority sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <div className="container">
        <div>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={15} aria-hidden />
            {parent && <><Link href={`/${parent.toLowerCase()}`}>{parent}</Link><ChevronRight size={15} aria-hidden /></>}
            <span aria-current="page">{title}</span>
          </nav>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
