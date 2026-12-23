import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Factory,
  PanelsTopLeft,
  Workflow,
  ShieldCheck,
  Zap,
  PenTool,
  Wrench,
  Settings2,
  Component,
  Boxes,
  HardHat,
  Building2,
  House,
  Quote,
  Cable,
  Hammer,
  ClipboardCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  solutions,
  process,
  faqs,
  industries,
  reasons,
  testimonials,
  galleryItems,
} from "@/data/content";
import { SITE_CONFIG, whatsappUrl } from "@/config/site";
const serviceIcons = [
  Hammer,
  PanelsTopLeft,
  Zap,
  Component,
  Workflow,
  Factory,
  Wrench,
];
const galleryImages = [
  "/new1.webp",
  "/new2.webp",
  "/new3.webp",
  "/new4.webp",
  "/new5.webp",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85",
];
export default function Home() {
  const wa = whatsappUrl(
    "Hello PROCUT Engineering, I would like to discuss a custom project."
  );
  return (
    <>
      <section className="hero">
        <div className="hero-image">
          <Image
            src="/new2.webp"
            alt="Industrial engineering and fabrication workshop"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-kicker">
            <span /> {SITE_CONFIG.city.toUpperCase()},{" "}
            {SITE_CONFIG.country.toUpperCase()} <b>—</b>{" "}
            {SITE_CONFIG.tagline.toUpperCase()}
          </div>
          <h1>
            Procut Engineering — <em>Customised To Fit Your Requirements</em>
          </h1>
          <h2 className="hero-subtitle">Cut To Your Spec.</h2>
          <p>
            From sheet fabrication and busbars to full installation and
            maintenance — we design, fabricate, wire, install, test, commission,
            maintain and keep electrical systems running for industrial,
            commercial, mining and domestic applications.
          </p>
          <p className="hero-note">
            No standard one-size-fits-all enclosure. We build to your size, your
            spec, and your site.
          </p>
          <div className="hero-actions">
            <Link href="/quote" className="button button-orange">
              Get a custom quote <ArrowUpRight size={17} />
            </Link>
            <Link href="/projects" className="button button-outline">
              See our work <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-foot">
            <span>01 / CUSTOM ENGINEERING</span>
            <span>
              SCROLL TO EXPLORE <ArrowDown size={14} />
            </span>
          </div>
        </div>
        <div className="hero-index">PC—ZW</div>
      </section>
      <section className="trust-strip">
        <div className="container">
          <p>
            Sheet Fabrication <i /> Electrical Enclosures <i /> Wiring <i />{" "}
            Switchgear <i /> Copper Busbars <i /> Steel Trunking <i />{" "}
            Installation <i /> Maintenance
          </p>
          <span>
            INDUSTRIAL <b>·</b> COMMERCIAL <b>·</b> MINING <b>·</b> DOMESTIC
          </span>
        </div>
      </section>
      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">
              <i /> ABOUT PROCUT ENGINEERING
            </span>
            <h2>
              One Team. From Fabrication To <em>Maintenance.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              Procut Engineering is your complete electrical partner. We don't
              just make the enclosure and leave — we fabricate it, wire it,
              install it, test it, commission it, maintain it and keep it
              running.
            </p>
            <p>
              Tell us what you need. We customise to fit your requirements. Cut
              to your spec.
            </p>
            <Link className="text-link" href="/about">
              Discover PROCUT <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="solutions-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="One team. Every stage of the job."
            description="From custom metalwork and electrical assemblies to installation and ongoing support, our services are shaped around your site and specification."
          />
          <div className="solution-grid services-grid">
            {solutions.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <article className="solution-card" key={s.title}>
                  <span className="solution-number">0{i + 1}</span>
                  <Icon size={28} strokeWidth={1.5} />
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link className="service-link" href="/quote">
                    Enquire about this service <ArrowUpRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="services-bottom">
            <Link href="/quote" className="button button-orange">
              Get a quote for any service <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="capability-band">
        <div className="capability-photo">
          <Image
            src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=85"
            alt="Metal fabrication and electrical assembly"
            fill
            sizes="50vw"
          />
        </div>
        <div className="capability-copy">
          <span className="eyebrow">
            <i /> BUILT AROUND YOUR SPECIFICATION
          </span>
          <h2>
            From the first drawing to the <em>final connection.</em>
          </h2>
          <p>
            We bring fabrication, electrical wiring and project delivery
            together. Tell us the dimensions, materials, finish, operating
            environment and installation requirements — we'll work with you to
            define a solution that fits.
          </p>
          <ul>
            {[
              "Custom sheet fabrication and enclosures",
              "Electrical wiring, switchgear and motor controls",
              "Copper busbars, trunking and cable management",
              "Installation, testing, commissioning and maintenance",
            ].map((x) => (
              <li key={x}>
                <Check size={16} />
                {x}
              </li>
            ))}
          </ul>
          <Link href="/capabilities" className="button button-orange">
            Explore our capabilities <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="why-section section-pad">
        <div className="container why-grid">
          <div>
            <span className="eyebrow">
              <i /> WHY PROCUT ENGINEERING
            </span>
            <h2>
              Custom-built.
              <br />
              <em>Cut to your spec.</em>
            </h2>
            <p>
              Every site and application has its own requirements. We focus on
              practical customisation and a connected service from fabrication
              through to ongoing support.
            </p>
            <Link href="/about" className="text-link">
              More about us <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="why-list">
            {reasons.map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="industries-section">
        <div className="container industries-grid">
          <div>
            <span className="eyebrow">
              <i /> INDUSTRIES WE SERVE
            </span>
            <h2>
              Solutions for the places that <em>keep moving.</em>
            </h2>
            <p>
              Our work is shaped around the demands of the environment,
              equipment and people who rely on each electrical system.
            </p>
          </div>
          <div className="industry-cards">
            {industries.map((x, i) => {
              const Icon = [Factory, Building2, HardHat, House][i];
              return (
                <div className="industry-card" key={x.title}>
                  <Icon />
                  <div>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="process-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="From your idea to ongoing support."
            description="A straightforward process keeps the requirement, specification and delivery aligned at every stage."
          />
          <div className="process-grid process-five">
            {process.map((p) => (
              <div className="process-card" key={p.n}>
                <span>{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="gallery-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="OUR WORK"
            title="A closer look at what we do."
            description="A gallery area for PROCUT's fabrication, electrical assembly and installation photography. Replace the sample images with approved company project photos."
          />
          <div className="work-gallery">
            {galleryItems.map((g, i) => (
              <div
                className={`work-gallery-item work-gallery-item-${i + 1}`}
                key={g.title}
              >
                <div className="work-gallery-photo">
                  <Image
                    src={galleryImages[i]}
                    alt={`${g.title} — illustrative gallery image`}
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                  />
                </div>
                <span>
                  {String(i + 1).padStart(2, "0")} 
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="testimonials-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="CLIENT FEEDBACK"
            title="Built around the requirement."
            description="Feedback supplied for publication by PROCUT."
          />
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <blockquote key={t.attribution}>
                <Quote />
                <p>“{t.quote}”</p>
                <cite>— {t.attribution}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <section className="faq-section section-pad">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">
              <i /> GOOD TO KNOW
            </span>
            <h2>
              Questions, <em>answered.</em>
            </h2>
            <p>
              Need to discuss a particular specification, material or site
              requirement? Get in touch with our team.
            </p>
            <Link href="/contact" className="text-link">
              Contact our team <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={f.q}>
                <summary>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {f.q}
                  <b>+</b>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-inner">
          <span className="eyebrow">
            <i /> GET A CUSTOM QUOTE
          </span>
          <h2>
            Tell us what you need.
            <br />
            <em>We'll make it fit.</em>
          </h2>
          <p>
            Send your drawings, photos, sizes or project idea. We'll discuss
            your requirements and the next steps.
          </p>
          <div className="hero-actions">
            <Link href="/quote" className="button button-dark">
              Get a custom quote <ArrowUpRight size={17} />
            </Link>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                WhatsApp PROCUT <ArrowUpRight size={17} />
              </a>
            )}
          </div>
          <span className="cta-watermark">PROCUT</span>
        </div>
      </section>
    </>
  );
}
