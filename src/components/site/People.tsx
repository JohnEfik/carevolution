import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";
import { CtaLink } from "./CtaLink";

const HR = [
  ["Recruitment and Selection", "Attracting qualified, compassionate, and dedicated individuals whose skills and values align with our commitment to quality care."],
  ["Equity, Diversity and Inclusion", "Promoting fair employment practices and a workplace where differences are respected and valued."],
  ["Orientation and Training", "Supporting employees through appropriate onboarding, role-specific training, and ongoing professional development."],
  ["Employee Wellness", "Recognizing the importance of employee well-being, workplace support, and a healthy work environment."],
  ["Performance Management", "Encouraging accountability, professional conduct, feedback, and continuous improvement."],
  ["Workplace Health and Safety", "Promoting safe working conditions and compliance with applicable occupational health and safety requirements."],
  ["Employee Engagement", "Encouraging communication, collaboration, recognition, and meaningful participation in the workplace."],
];

const QUALITIES = [
  "Compassionate and respectful",
  "Accountable and dependable",
  "Committed to professional standards",
  "Inclusive and culturally responsive",
  "Collaborative and willing to learn",
  "Dedicated to making a positive difference",
];

export function People() {
  return (
    <section id="people" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28" data-reveal>
            <Eyebrow>People &amp; Culture</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Care Is Delivered by People
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p className="text-lg text-ink/85">
                We believe caring for our employees is just as important as caring for the people we serve. We value
                staff who are compassionate, respectful, dependable, skilled, and willing to listen.
              </p>
              <p>
                We are committed to providing a workplace where employees feel safe, respected, and valued. We support
                their well-being, encourage open communication, protect their rights, and provide opportunities to learn
                and grow.
              </p>
              <p className="font-semibold text-ink">
                When our people feel supported, they are better able to provide meaningful care to others.
              </p>
            </div>
            <Illustration name="people" shape="soft" tint="sage" className="mt-10 aspect-[5/4] w-full" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal>
            <h3 className="text-3xl font-bold text-ink">Human Resources</h3>
            <p className="mt-3 text-base text-muted-foreground">
              Our Human Resources function supports the development of a positive, inclusive, and accountable workplace.
              We are committed to responsible people management and practices that support both employee well-being and
              organizational effectiveness.
            </p>
          </div>
          <dl className="mt-8 divide-y divide-border border-y border-border" data-reveal-stagger>
            {HR.map(([term, desc]) => (
              <div key={term} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-heading text-lg font-bold text-sanctuary">{term}</dt>
                <dd className="text-base text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 rounded-[2rem] bg-white p-8 sm:p-10" data-reveal>
            <h3 className="text-3xl font-bold text-ink">Careers at CareVolution</h3>
            <p className="mt-4 text-base text-muted-foreground">
              We welcome individuals who share our commitment to dignity, inclusion, compassionate service, and
              excellence. Whether working directly with individuals and families or supporting our organizational
              operations, every role contributes to our purpose.
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-growth">We value people who are</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {QUALITIES.map((q) => (
                <li key={q} className="rounded-full bg-sage-soft px-4 py-2 text-sm font-medium text-ink">
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base text-ink/85">
              Interested in being part of CareVolution? Please contact our team to learn about employment opportunities.
            </p>
            <CtaLink href="#contact" className="mt-6">
              Ask about careers
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
