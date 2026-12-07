import { Home, MapPin, ShieldCheck } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

export function Residence() {
  return (
    <section id="residence" className="relative bg-sanctuary text-white">
      <svg className="absolute -top-px left-0 h-10 w-full text-beige sm:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0h1440v28c-240 40-480 52-720 36S240 20 0 52z" />
      </svg>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:pb-32 lg:pt-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow light>Specialized Residential Care</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
              A place to feel at home. Support to live your own life.
            </h2>
            <p className="mt-8 max-w-2xl text-lg text-white/85">
              Home should be a place where a person feels safe, known, respected, and included. CareVolution&rsquo;s
              first residential home is a Children&rsquo;s Residence for children and youth aged 0&ndash;17. The
              residence is being developed around children&rsquo;s safety, well-being, individual needs, developmental
              support, and positive relationships. Care should be responsive to each child&rsquo;s circumstances and
              provided in keeping with applicable licensing and child-protection requirements.
            </p>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="residence" shape="arch" tint="cream" className="mx-auto aspect-[4/5] w-full max-w-sm" />
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          <article className="rounded-[2rem] bg-white p-8 text-ink lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-sage-soft text-growth">
                <Home className="size-5" aria-hidden />
              </span>
              <h3 className="text-2xl font-bold leading-tight text-sanctuary">
                Our First Children&rsquo;s Residence &ndash; Belleville
              </h3>
            </div>
            <p className="mt-5 text-base text-muted-foreground">
              Our first residential project is the CareVolution Children&rsquo;s Residence for children and youth aged
              0&ndash;17 at 7 Cottonwood Drive, Belleville, Ontario, K8N 0J3. This is the starting point for
              CareVolution&rsquo;s residential services. Information about referrals, admission, eligibility, capacity,
              and available supports will be shared in accordance with the residence&rsquo;s approved program and
              applicable requirements.
            </p>
            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-sage-soft text-growth">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <h3 className="text-xl font-bold leading-tight text-sanctuary">
                  Children&rsquo;s Residence &ndash; Initial Residential Service
                </h3>
              </div>
              <p className="mt-4 text-base text-muted-foreground">
                Our initial residential service focuses on providing a safe, nurturing, and structured home for children
                and youth aged 0&ndash;17 who require residential care and support. Our approach is centred on each
                child&rsquo;s safety, well-being, development, identity, relationships, and individual care needs.
                Services will be delivered in accordance with the residence&rsquo;s applicable licence, approvals, and
                operating requirements.
              </p>
            </div>
          </article>

          <aside className="flex flex-col justify-between gap-8 rounded-[2rem] bg-sanctuary-deep p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">Find us</p>
              <p className="mt-4 flex gap-3 font-heading text-2xl font-bold leading-snug">
                <MapPin className="mt-1 size-6 shrink-0 text-white/80" aria-hidden />
                <span>
                  7 Cottonwood Drive
                  <br />
                  Belleville, Ontario
                  <br />
                  K8N 0J3
                </span>
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-white/70">Ages</dt>
                  <dd className="mt-1 font-heading text-xl font-bold">0&ndash;17</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-white/70">Setting</dt>
                  <dd className="mt-1 font-heading text-xl font-bold">Residence</dd>
                </div>
              </dl>
            </div>
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-white px-5 font-semibold text-sanctuary transition-colors hover:bg-cream"
            >
              Ask about the residence
            </a>
          </aside>
        </div>

        <p className="mx-auto mt-16 max-w-4xl text-center font-heading text-2xl font-medium leading-snug text-white sm:text-3xl" data-reveal>
          Our goal is not simply to provide a place to stay. It is to help create a home where people are listened to,
          supported to make choices, build skills, form relationships, and take part in everyday life.
        </p>
      </div>
    </section>
  );
}
