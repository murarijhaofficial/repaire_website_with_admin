import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { brandName, business, phoneLabel } from "../lib/business";
import { publishedContent } from "../lib/site-content";
import { SiteBrand } from "./SiteBrand";

export async function SiteFooter() {
  const [hero, copy] = await Promise.all([publishedContent("hero"), publishedContent("request")]);
  const mapLocation = business.ready ? business.address : hero.location;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapLocation)}`;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-identity">
          <SiteBrand href="/#page-top" tagline={copy.brandNote} />
          <p>{copy.footer}</p>
          {!business.ready && (
            <a className="footer-location" href={mapUrl}>
              <MapPin size={16} aria-hidden="true" />View service area on map: {mapLocation}
            </a>
          )}
        </div>

        <nav className="footer-links" aria-labelledby="footer-services">
          <h2 id="footer-services">Services &amp; coverage</h2>
          <ul>
            <li><a href="/#services">Repair services</a></li>
            <li><a href="/#equipment">Equipment types</a></li>
            <li><a href="/#areas">Service area</a></li>
            <li><a href="/#faq">Frequently asked questions</a></li>
          </ul>
        </nav>

        <div className="footer-contact">
          <h2>Service enquiries</h2>
          {(business.phone || business.ready) && (
            <address className="footer-contact-details">
              {business.phone && <a href={`tel:${business.phone}`}><Phone size={16} aria-hidden="true" />{phoneLabel}</a>}
              {business.ready && (
                <>
                  <a href={`mailto:${business.email}`}><Mail size={16} aria-hidden="true" />{business.email}</a>
                  <a href={mapUrl}><MapPin size={16} aria-hidden="true" />View on map: {mapLocation}</a>
                </>
              )}
            </address>
          )}
          <a className="btn primary" href="/#request">{hero.cta}<ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>

      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} {brandName}</small>
        <nav aria-label="Legal">
          <a href="/privacy-policy">Privacy policy</a>
          <a href="/terms">Terms of service</a>
        </nav>
        <a className="footer-top" href="#page-top"><ArrowUp size={16} aria-hidden="true" />Back to top</a>
      </div>
    </footer>
  );
}
