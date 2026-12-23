import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { SITE_CONFIG, contactHref, whatsappUrl } from "@/config/site";
import { Logo } from "./logo";
export function Footer() {
  const wa = whatsappUrl(
    "Hello PROCUT Engineering, I would like to make an enquiry."
  );
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Logo light />
            <p className="footer-desc">
              {SITE_CONFIG.tagline} — {SITE_CONFIG.slogan} Sheet fabrication,
              enclosures, wiring, switchgear, copper busbars, steel trunking,
              installation and maintenance for industrial, commercial, mining
              and domestic requirements.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/about">About PROCUT</Link>
            <Link href="/solutions">Services</Link>
            <Link href="/products">Products</Link>
            <Link href="/capabilities">Capabilities</Link>
            <Link href="/projects">Our work</Link>
          </div>
          <div>
            <h4>Our services</h4>
            <Link href="/solutions">Sheet fabrication</Link>
            <Link href="/solutions">Electrical enclosures</Link>
            <Link href="/solutions">Wiring & switchgear</Link>
            <Link href="/solutions">Copper busbars</Link>
            <Link href="/solutions">Steel trunking</Link>
            <Link href="/solutions">Installation & maintenance</Link>
          </div>
          <div>
            <h4>Get in touch</h4>
            <p>
              <MapPin size={15} />
              {SITE_CONFIG.address}
            </p>
            <p>
              <Phone size={15} />
              {SITE_CONFIG.phone}
            </p>
            <p>
              <Mail size={15} />
              <a href={contactHref()}>{SITE_CONFIG.email}</a>
            </p>
            <p>
              <Mail size={15} />
              <a href={`mailto:${SITE_CONFIG.secondaryEmail}`}>
                {SITE_CONFIG.secondaryEmail}
              </a>
            </p>
            {wa && (
              <a
                className="footer-quote"
                href={wa}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp 0772 340 505 <ArrowUpRight size={15} />
              </a>
            )}
            <a
              className="footer-quote"
              href={whatsappUrl(
                "Hello PROCUT Engineering, I would like to make an enquiry.",
                SITE_CONFIG.whatsappNumbers[1]
              )}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp 0774 344 444 <ArrowUpRight size={15} />
            </a>
            <Link className="footer-quote" href="/quote">
              Get a custom quote <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="footer-tagline">
          Customised To Fit Your Requirements <b>—</b> Cut To Your Spec.
        </div>
        <div className="footer-bottom">
          <span>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.companyName}. All rights
            reserved.
          </span>
          <div>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms & conditions</Link>
          </div>
          <span>{SITE_CONFIG.address}</span>
        </div>
      </div>
    </footer>
  );
}
