// Layout adapted from "Services List" by balick on 21st.dev
// https://21st.dev/@balick/components/services-01
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./Eyebrow";

const AREAS = [
  {
    title: "Specialized Residential Care",
    note: "Our first home: the Children\u2019s Residence in Belleville",
    description:
      "Providing safe, supportive residential services for children and adults, with individualized and adaptive support for people with developmental and intellectual disabilities. Our residential plans also include respite, supported independent living, and transitional residential support.",
    tags: ["Children\u2019s residence", "Adult residential care", "Respite", "Supported independent living"],
    href: "#residence",
  },
  {
    title: "Child & Family Services",
    description:
      "Supporting children\u2019s well-being and development while working alongside families to provide care, guidance, and practical support.",
    tags: ["Early childhood development", "Family-centred support", "Child well-being"],
    href: "#family",
  },
  {
    title: "Rehabilitation & Recovery",
    description:
      "Helping people rebuild skills, confidence, and independence after illness, injury, or changes in their abilities.",
    tags: ["Skills", "Confidence", "Independence"],
    href: "#contact",
  },
  {
    title: "Seniors\u2019 Care",
    description:
      "Supporting older adults to live with comfort, choice, dignity, connection, and the greatest independence possible.",
    tags: ["Comfort", "Choice", "Dignity", "Connection"],
    href: "#contact",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Care That Starts With the Individual
            </h2>
          </div>
          <div className="space-y-4 text-base text-muted-foreground lg:col-span-5 lg:pt-14">
            <p>
              People are not all the same, so care should not be one-size-fits-all. We work to understand each
              person&rsquo;s situation and agree on support that is meaningful, respectful, and appropriate.
            </p>
            <p>
              Across all our services, we are committed to making care more compassionate, respectful, and meaningful
              by responding to individual needs and supporting every person to live with dignity, purpose, and
              independence, and to be <strong className="font-semibold text-ink">ALIVE</strong>.
            </p>
          </div>
        </div>

        <h3 className="mt-16 text-sm font-semibold uppercase tracking-[0.16em] text-ink/70">
          How We Put Care Into Practice
        </h3>
        <ul className="mt-5 divide-y divide-border border-y border-border" data-reveal-stagger>
          {AREAS.map((area, index) => (
            <li key={area.title}>
              <a
                href={area.href}
                className="group grid grid-cols-1 gap-4 py-9 transition-colors sm:grid-cols-[3.5rem_1fr_auto] sm:gap-6 lg:grid-cols-[4rem_1fr_1.4fr_auto] lg:gap-10"
              >
                <span className="font-heading text-2xl font-bold text-sage sm:pt-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-heading text-2xl font-bold leading-tight text-ink transition-colors group-hover:text-sanctuary sm:text-3xl">
                    {area.title}
                  </p>
                  {area.note && <p className="mt-2 text-sm font-semibold text-growth">{area.note}</p>}
                </div>
                <div className="sm:col-start-2 lg:col-start-auto">
                  <p className="text-base leading-7 text-muted-foreground">{area.description}</p>
                  <ul aria-label="Includes" className="mt-4 flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-border bg-cream px-3 py-1 text-sm text-ink/80">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="hidden size-12 items-center justify-center rounded-full border border-border text-sanctuary transition-colors duration-200 group-hover:border-sanctuary group-hover:bg-sanctuary group-hover:text-white sm:col-start-3 sm:row-start-1 sm:flex lg:col-start-4">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
