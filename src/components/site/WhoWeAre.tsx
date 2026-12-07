import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";
import { CtaLink } from "./CtaLink";

export function WhoWeAre() {
  return (
    <section id="who-we-are" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal>
          <Illustration name="belong" shape="soft" tint="sand" className="aspect-square w-full lg:sticky lg:top-28" />
        </div>

        <div className="lg:col-span-7">
          <div data-reveal>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Care is more than a service. It is a responsibility.
            </h2>
          </div>

          <div className="mt-8 space-y-5 text-lg text-ink/85" data-reveal>
            <p>
              CareVolution Healthcare Inc. is a Canadian organization dedicated to providing safe, supportive, and
              person-centred residential care for children and youth.
            </p>
            <p className="text-base text-muted-foreground">
              We believe every child is entitled to feel safe, respected, valued, and included, regardless of their
              circumstances or support needs.
            </p>
          </div>

          <div className="mt-10 grid gap-8 text-base text-muted-foreground sm:grid-cols-2" data-reveal-stagger>
            <p>
              Our approach recognizes that children are individuals with unique abilities, experiences, personalities,
              cultures, and developmental needs. We strive to support well-being, encourage growth, and promote positive
              relationships.
            </p>
            <div className="space-y-5">
              <p>
                We understand residential care involves more than meeting daily needs. It requires patience,
                consistency, professionalism, and a genuine commitment to each child.
              </p>
              <p>
                At CareVolution, we are building an organization where children are treated with dignity, families are
                respected, employees are supported, and community partnerships are valued.
              </p>
            </div>
          </div>

          <p
            className="mt-10 border-l-4 border-maple pl-6 font-heading text-2xl font-medium leading-snug text-ink sm:text-3xl"
            data-reveal
          >
            We are committed to providing meaningful care that recognizes the person behind the need.
          </p>

          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <CtaLink href="#residence">Learn About Our Children&rsquo;s Residence</CtaLink>
            <CtaLink href="#contact" variant="secondary">
              Connect with Our Team
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
