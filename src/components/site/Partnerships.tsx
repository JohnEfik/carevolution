import { Check } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";
import { CtaLink } from "./CtaLink";

const PARTNERS = [
  "Child and family service organizations",
  "Schools and educational institutions",
  "Healthcare professionals and community health providers",
  "Child development and specialized support professionals",
  "Community and recreational organizations",
  "Family support networks and relevant service providers",
  "Government and community agencies",
];

export function Partnerships() {
  return (
    <section id="partnerships" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="partners" shape="arch" tint="sand" className="mx-auto aspect-[4/5] w-full max-w-sm" />
          </div>

          <div className="lg:col-span-7">
            <div data-reveal>
              <Eyebrow>Partnerships &amp; Collaboration</Eyebrow>
              <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
                Better Outcomes Begin with Working Together.
              </h2>
              <div className="mt-6 space-y-4 text-base text-muted-foreground">
                <p className="text-lg text-ink/85">
                  Supporting children is a shared responsibility. Meaningful care improves when families, professionals,
                  and community organizations work together.
                </p>
                <p>
                  At CareVolution, we recognize that children benefit from the knowledge, experience, and support of many
                  people and organizations throughout their development.
                </p>
                <p>
                  We value professional relationships built on trust, respect, communication, accountability, and a shared
                  commitment to children&rsquo;s well-being.
                </p>
              </div>
            </div>

            <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-ink/70" data-reveal>
              Who We Hope to Work With
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2" data-reveal-stagger>
              {PARTNERS.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-white p-4 text-base text-ink/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-growth" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-[2rem] bg-sand p-8 sm:p-10" data-reveal>
              <h3 className="text-3xl font-bold text-ink">Let&rsquo;s Work Together</h3>
              <div className="mt-4 space-y-3 text-base text-ink/80">
                <p>
                  We welcome conversations with organizations, professionals, and community partners who share our
                  commitment to children&rsquo;s safety, dignity, growth, and inclusion.
                </p>
                <p>
                  If you are a service provider, community organization, or professional interested in collaboration, we
                  invite you to connect with us.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <CtaLink href="#contact">Explore Partnership Opportunities</CtaLink>
                <CtaLink href="#contact" variant="secondary">
                  Contact Our Team
                </CtaLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
