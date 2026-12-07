import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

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
              Care Is a Human Relationship. Everyone Deserves to Belong.
            </h2>
          </div>

          <div className="mt-8 space-y-5 text-lg text-ink/85" data-reveal>
            <p>
              We believe care should help people feel safe, respected, heard, and included. It should make room for
              each person&rsquo;s abilities, culture, relationships, choices, and hopes for the future.
            </p>
            <p className="text-base text-muted-foreground">
              Finding the right care can be difficult. Families may be looking for a supportive home for a child or
              adult with a developmental or intellectual disability, help with child and family needs, rehabilitation
              after a major change in health, or support for an older family member. Whatever the reason, people
              deserve clear information and care that listens before it acts.
            </p>
          </div>

          <p className="mt-10 border-l-4 border-maple pl-6 font-heading text-2xl font-medium leading-snug text-ink sm:text-3xl" data-reveal>
            CareVolution is here to help people find support that fits their lives.
          </p>

          <div className="mt-10 grid gap-8 text-base text-muted-foreground sm:grid-cols-2" data-reveal-stagger>
            <p>
              We are a Canadian healthcare and community services organization. Our areas of focus are specialized
              residential care for children and adults, child and family services, rehabilitation and recovery, and
              seniors&rsquo; care. Across these services, we aim to offer practical support with compassion, honesty,
              respect, and care shaped around the individual.
            </p>
            <div className="space-y-5">
              <p>
                We do not assume that one approach works for everyone. We ask, listen, and work with each person and
                family to understand their circumstances, strengths, needs, and goals.
              </p>
              <p>
                For us, care is not simply a service delivered to someone. It is a responsibility shared with them. It
                should make everyday life safer, more fulfilling, and more connected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
