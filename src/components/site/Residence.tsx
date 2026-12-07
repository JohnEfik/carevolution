import { BookOpen, HeartHandshake, Home, MapPin, ShieldCheck, Sprout, UserRound, UsersRound } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const AREAS = [
  {
    icon: ShieldCheck,
    title: "A Safe and Supportive Home",
    text: "We are committed to creating a welcoming, structured home that prioritizes children’s safety, dignity, and well-being.",
  },
  {
    icon: UserRound,
    title: "Individualized Support",
    text: "We recognize every child is different and value individualized approaches that consider each child’s circumstances, abilities, identity, needs, and strengths.",
  },
  {
    icon: Sprout,
    title: "Personal Development and Life Skills",
    text: "We encourage children to develop confidence, communication, social skills, independence, and daily living skills suited to their age and abilities.",
  },
  {
    icon: HeartHandshake,
    title: "Emotional and Social Well-being",
    text: "We recognize the importance of positive relationships, encouragement, emotional support, and an environment where each child feels heard and valued.",
  },
  {
    icon: BookOpen,
    title: "Education, Recreation and Learning",
    text: "We value opportunities for children to engage in education, recreation, creative activities, and experiences that support their learning, interests, and development.",
  },
  {
    icon: UsersRound,
    title: "Family and Community Connections",
    text: "We recognize the importance of maintaining meaningful relationships with families, caregivers, and community networks, as appropriate to each child’s circumstances and care arrangements.",
  },
];

export function Residence() {
  return (
    <section id="residence" className="relative bg-sanctuary text-white">
      <svg className="absolute -top-px left-0 h-10 w-full text-sand sm:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0h1440v28c-240 40-480 52-720 36S240 20 0 52z" />
      </svg>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:pb-32 lg:pt-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow light>Our Children&rsquo;s Residence</Eyebrow>
            <p className="mt-5 font-heading text-xl italic text-white/85 sm:text-2xl">
              A Safe Place to Grow. A Caring Place to Belong.
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
              A home should be a place where children feel safe, welcome, respected, and supported.
            </h2>
            <div className="mt-8 max-w-2xl space-y-4 text-lg text-white/85">
              <p>
                The Children&rsquo;s Residence will provide residential care for children and youth aged 6&ndash;17 who
                require a supportive living environment.
              </p>
              <p className="text-base">
                Located in Belleville, Ontario, our residence prioritizes children&rsquo;s safety, well-being, individual
                needs, personal development, and positive relationships.
              </p>
              <p className="text-base">
                We recognize every child has unique experiences and support needs. Our approach centers on understanding
                each child and creating an environment that encourages growth, stability, participation, and belonging.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="residence" shape="arch" tint="cream" className="mx-auto aspect-[4/5] w-full max-w-sm" />
          </div>
        </div>

        <h3 className="mt-20 text-sm font-semibold uppercase tracking-[0.16em] text-white/75" data-reveal>
          What Our Residential Care Is About
        </h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {AREAS.map((area) => (
            <li
              key={area.title}
              className="rounded-[1.75rem] bg-white/[0.08] p-7 ring-1 ring-white/15 transition-colors duration-300 hover:bg-white/[0.12]"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-sanctuary">
                <area.icon className="size-5" aria-hidden />
              </span>
              <h4 className="mt-5 font-heading text-xl font-bold leading-snug">{area.title}</h4>
              <p className="mt-3 text-base leading-7 text-white/80">{area.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          <article className="rounded-[2rem] bg-white p-8 text-ink sm:p-10 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-soft text-growth">
                <Home className="size-5" aria-hidden />
              </span>
              <h3 className="text-2xl font-bold leading-tight text-sanctuary">
                Our First Children&rsquo;s Residence &ndash; Belleville
              </h3>
            </div>
            <div className="mt-5 space-y-4 text-base text-muted-foreground">
              <p>
                Our first residential project is located at{" "}
                <strong className="font-semibold text-ink">7 Cottonwood Drive, Belleville, Ontario, K8N 0J3</strong>.
              </p>
              <p>This residence marks an important step in CareVolution&rsquo;s commitment to children&rsquo;s residential care.</p>
              <p>
                We are focused on developing a home that reflects our values and provides a foundation for safe,
                responsible, meaningful care.
              </p>
            </div>
            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              Information regarding referrals, eligibility, admissions, capacity, and available supports will be provided
              in line with the approved residential program and relevant licensing requirements.
            </p>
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
            </div>
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-white px-5 font-semibold text-sanctuary transition-colors hover:bg-cream"
            >
              Connect with Our Team
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
