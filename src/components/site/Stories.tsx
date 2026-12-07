import { HandHeart, Home, Sprout, UsersRound } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const THEMES = [
  {
    icon: Home,
    title: "A Place to Belong",
    text: "A supportive environment can make a meaningful difference in someone\u2019s life. We believe everyone deserves a place where they feel welcomed, respected, and accepted.",
  },
  {
    icon: Sprout,
    title: "Every Ability Has Value",
    text: "We recognize that every individual has strengths, abilities, and potential. Our approach focuses on recognizing those strengths and supporting people to participate meaningfully in everyday life.",
  },
  {
    icon: HandHeart,
    title: "The Strength of Families and Caregivers",
    text: "Families and caregivers play an important role in the lives of the people they support. We value their experiences, recognize their contributions, and believe in the importance of collaborative care.",
  },
  {
    icon: UsersRound,
    title: "Stronger Together",
    text: "Communities become stronger when individuals are included and supported. We believe meaningful connections, shared responsibility, and community participation contribute to better experiences and outcomes.",
  },
];

export function Stories() {
  return (
    <section id="stories" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>Our Stories</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Care Begins When We Take Time to Hear Someone&rsquo;s Story.
            </h2>
            <div className="mt-6 space-y-4 text-lg text-ink/85">
              <p>
                Every person has a story: the people they love, the experiences that shaped them, the things they enjoy,
                and the hopes they carry.
              </p>
              <p className="text-base text-muted-foreground">
                We believe care becomes more meaningful when we take time to know the person, not just the reason they
                need support. Our commitment is to create environments where individuals and families can experience
                support, dignity, connection, and a sense of belonging.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="stories" shape="soft" tint="sand" className="mx-auto aspect-[5/4] w-full max-w-lg" />
          </div>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
          {THEMES.map((theme, i) => (
            <li
              key={theme.title}
              className={`rounded-[2rem] border border-border bg-cream p-7 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(20,40,74,0.4)] ${
                i % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-sage-soft text-growth">
                <theme.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-bold leading-snug text-ink">{theme.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted-foreground">{theme.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 rounded-[2rem] bg-sanctuary p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center" data-reveal>
          <div className="lg:col-span-8">
            <h3 className="text-3xl font-bold">Share Your Story</h3>
            <p className="mt-3 text-base text-white/85">
              We value the voices and experiences of individuals, families, caregivers, employees, and community members.
              If you would like to share your experience with CareVolution, we welcome you to connect with us.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-sanctuary transition-colors hover:bg-cream"
            >
              Share your story
            </a>
          </div>
        </div>
        <p className="mt-6 max-w-4xl text-sm text-muted-foreground">
          Stories and testimonials published on this website will be based on genuine experiences and shared only with
          appropriate informed consent and privacy protections. The themes above are illustrative statements of our
          organizational commitments, not actual client testimonials.
        </p>
      </div>
    </section>
  );
}
