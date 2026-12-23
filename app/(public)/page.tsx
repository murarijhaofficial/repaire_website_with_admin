import type { Metadata } from "next";
import {
  ArrowDown, ArrowRight, Barcode, Check, ChevronDown, ClipboardList,
  FileSearch, Mail, MapPin, Network, Phone, Printer, ScanLine, Wrench,
} from "lucide-react";
import { EnquiryForm } from "../../components/EnquiryForm";
import { MobileNavigation } from "../../components/MobileNavigation";
import { SiteBrand } from "../../components/SiteBrand";
import { business, phoneLabel } from "../../lib/business";
import { contentItems } from "../../lib/content-fields";
import { enquiryConfig } from "../../lib/enquiry-config";
import { publishedContent } from "../../lib/site-content";


export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle: title, seoDescription: description } = await publishedContent("hero");
  return {
    title,
    description,
    ...(business.ready && { alternates: { canonical: "/" } }),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      ...(business.ready && {
        url: "/",
        siteName: business.name,
        images: [{
          url: "/images/technician.webp",
          width: 1280,
          height: 853,
          alt: "Commercial copier inspection",
        }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      ...(business.ready && { images: ["/images/technician.webp"] }),
    },
  };
}

const navigation = [
  ["#services", "Services"],
  ["#equipment", "Equipment"],
  ["#areas", "Service area"],
  ["#faq", "FAQ"],
] as const;

function QuoteLink({ children }: { children: string }) {
  return <a className="btn primary" href="#request">{children}<ArrowRight size={18} aria-hidden="true" /></a>;
}

const serviceIcons = [Wrench, ScanLine, Network];
const equipmentIcons = [Printer, ScanLine, Barcode, Printer];
const stepIcons = [ClipboardList, FileSearch, Check];

export default async function Home() {
  const enquiry = enquiryConfig();
  const [hero, services, equipment, steps, areas, faq, request] = await Promise.all([
    publishedContent("hero"), publishedContent("services"), publishedContent("equipment"),
    publishedContent("steps"), publishedContent("areas"), publishedContent("faqs"), publishedContent("request"),
  ]);
  const serviceCards = contentItems(services, serviceIcons.length);
  const structuredData = business.ready ? {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": new URL("/#business", business.url).href,
    name: business.name,
    url: new URL("/", business.url).href,
    description: hero.seoDescription,
    image: new URL("/images/technician.webp", business.url).href,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressCountry: "US",
    },
    areaServed: business.areas.map(name => ({ "@type": "Place", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Commercial printer repair services",
      itemListElement: serviceCards.map(({ title, text }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description: text },
      })),
    },
  } : null;

  return (
    <>
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      )}
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="container nav">
          <SiteBrand href="#page-top" tagline={request.brandNote} />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="nav-quote"><QuoteLink>{hero.cta}</QuoteLink></div>
          <MobileNavigation links={navigation} quoteLabel={hero.cta} />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><MapPin size={17} aria-hidden="true" /> {hero.location}</p>
              <h1>{hero.heading}<span>{/[.!?]$/.test(hero.heading) ? "" : "."}</span></h1>
              <p className="hero-description">{hero.intro}</p>
              <div className="hero-actions">
                <QuoteLink>{hero.cta}</QuoteLink>
                {business.phone && <a className="btn outline" href={"tel:" + business.phone}><Phone size={17} aria-hidden="true" />{phoneLabel}</a>}
              </div>
              <p className="hero-note"><Check size={17} aria-hidden="true" /> {hero.audience}</p>
            </div>
            <figure className="hero-figure">
              <img src="/images/technician.webp" alt="Technician inspecting the inside of an office copier" width={1280} height={853} fetchPriority="high" />
              <figcaption><span aria-hidden="true" /> {hero.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2>{services.heading}</h2>
            </div>
            <div className="service-grid">
              {serviceCards.map(({ title, text }, index) => {
                const Icon = serviceIcons[index];
                return (
                  <article key={index} className="service-card">
                    <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="equipment" className="section equipment-section">
          <div className="container split">
            <img className="equipment-photo" src="/images/detail.webp" alt="Close-up of a printer’s paper feed and internal components" width={1200} height={800} loading="lazy" />
            <div>
              <div className="section-heading">
                <p className="eyebrow">{equipment.eyebrow}</p>
                <h2>{equipment.heading}</h2>
                <p>{equipment.intro}</p>
              </div>
              <ul className="equipment-list">
                {contentItems(equipment, equipmentIcons.length).map(({ title, text }, index) => {
                  const Icon = equipmentIcons[index];
                  return (
                    <li key={index}>
                      <Icon size={22} aria-hidden="true" />
                      <div><h3>{title}</h3><p>{text}</p></div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <h2>{steps.heading}</h2>
            </div>
            <ol className="steps">
              {contentItems(steps, stepIcons.length).map(({ title, text }, index) => {
                const Icon = stepIcons[index];
                return (
                  <li key={index}>
                    <span className="icon-tile"><Icon size={23} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="areas" className="area-section">
          <div className="container area-grid">
            <div>
              <p className="eyebrow"><MapPin size={17} aria-hidden="true" /> {areas.eyebrow}</p>
              <h2>{areas.heading}</h2>
              <p>{areas.intro}</p>
              <a className="text-link" href="#request">{areas.cta} <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            {business.ready ? (
              <div className="area-card">
                <h3>{areas.communities}</h3>
                <ul>{business.areas.map(area => <li key={area}><MapPin size={16} aria-hidden="true" />{area}</li>)}</ul>
              </div>
            ) : (
              <div className="area-card preview-area">
                <MapPin size={32} aria-hidden="true" />
                <h3>Sheridan, Wyoming</h3>
                <p>Local coverage is pending confirmation.</p>
              </div>
            )}
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container split faq-grid">
            <div className="section-heading">
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2>{faq.heading}</h2>
            </div>
            <div className="faq-list">
              {contentItems(faq, 5).map(({ title, text }, index) => (
                <details key={index}>
                  <summary>{title}<ChevronDown size={19} aria-hidden="true" /></summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="request" className="request-section">
          <div className="container request-grid">
            <div>
              <h2>{request.heading}</h2>
              <p>{request.intro}</p>
              {(business.phone || business.ready) && (
                <address className="contact-lines">
                  {business.phone && <a href={"tel:" + business.phone}><Phone size={20} aria-hidden="true" />{phoneLabel}</a>}
                  {business.ready && (
                    <>
                      <a href={"mailto:" + business.email}><Mail size={20} aria-hidden="true" />{business.email}</a>
                      <span><MapPin size={20} aria-hidden="true" />{business.address}</span>
                    </>
                  )}
                </address>
              )}
            </div>
            <EnquiryForm
              heading={request.formHeading}
              quoteLabel={hero.cta}
              available={Boolean(enquiry)}
              siteKey={enquiry?.turnstile?.siteKey}
            />
          </div>
        </section>
      </main>

    </>
  );
}
