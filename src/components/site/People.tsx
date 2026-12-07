import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";
import { CtaLink } from "./CtaLink";

const COMMITMENTS = [
  [
    "Recruitment and Selection",
    "We seek qualified, compassionate, and responsible individuals whose experience, skills, and values reflect our commitment to children’s safety and well-being.",
  ],
  ["Orientation and Training", "We provide employees with orientation, role-specific training, and ongoing development opportunities."],
  ["Employee Well-being", "We prioritize employee wellness, workplace support, and a healthy work environment."],
  [
    "Equity and Inclusion",
    "We promote a workplace where differences are respected, individuals are treated fairly, and all employees can contribute.",
  ],
  ["Professional Development", "We support continuous learning, professional growth, accountability, and high standards."],
  ["Workplace Health and Safety", "We are committed to maintaining safe working conditions and responsible practices."],
];

const QUALITIES = [
  "Compassion, patience, and empathy",
  "Professionalism and accountability",
  "Respect for the rights and individuality of the child",
  "Sound judgment and responsible decision-making",
  "Cultural awareness and inclusion",
  "Teamwork and effective communication",
  "A genuine commitment to learning and development",
];

export function People() {
  return (
    <section id="people" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28" data-reveal>
            <Eyebrow>Our People &amp; Culture</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Great care begins with people who care.
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p className="text-lg text-ink/85">
                The quality of care that children get is determined by the people who are with them every day.
              </p>
              <p>
                At CareVolution, we recognize that compassionate, dependable employees are vital to maintaining a safe,
                supportive, and positive home environment.
              </p>
              <p>
                We value individuals who are patient, respectful, responsible, skilled, and dedicated to meeting
                children&rsquo;s needs. We believe supporting our employees is as important as caring for the children we
                serve.
              </p>
              <p>
                We are committed to fostering a workplace where employees feel safe, respected, included, and valued. We
                encourage open communication, support well-being, uphold workplace rights, and provide opportunities for
                learning and professional growth.
              </p>
            </div>
            <Illustration name="people" shape="soft" tint="sage" className="mt-10 aspect-[5/4] w-full" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-3xl font-bold text-ink" data-reveal>
            Our Commitment to Employees
          </h3>
          <dl className="mt-8 divide-y divide-border border-y border-border" data-reveal-stagger>
            {COMMITMENTS.map(([term, desc]) => (
              <div key={term} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-heading text-lg font-bold text-sanctuary">{term}</dt>
                <dd className="text-base text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 rounded-[2rem] bg-white p-8 sm:p-10" data-reveal>
            <h3 className="text-3xl font-bold text-ink">Careers at CareVolution</h3>
            <p className="mt-4 text-base text-muted-foreground">
              We&rsquo;re looking for people who share our commitment to the well-being, dignity, inclusion, and
              compassionate care of children.
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-growth">
              We seek individuals who demonstrate
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {QUALITIES.map((q) => (
                <li key={q} className="rounded-full bg-sage-soft px-4 py-2 text-sm font-medium text-ink">
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-semibold text-ink">
              When employees feel supported, they are better equipped to provide meaningful care.
            </p>
            <p className="mt-2 text-base text-ink/85">Are you interested in joining our team?</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaLink href="#contact">Explore Career Opportunities</CtaLink>
              <CtaLink href="#contact" variant="secondary">
                Contact Our Team
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
