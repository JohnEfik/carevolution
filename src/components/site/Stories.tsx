import { HandHeart, Home, Sprout, Star, UsersRound } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const THEMES = [
  {
    icon: Home,
    title: "A Place to Belong",
    text: "Every child deserves to feel welcomed, accepted, and valued. We believe a supportive home fosters security, confidence, and a sense of belonging in children.",
  },
  {
    icon: Star,
    title: "Every Child Has Potential",
    text: "We recognize that each child has unique strengths, abilities, interests, and growth opportunities.",
  },
  {
    icon: UsersRound,
    title: "Relationships Make a Difference",
    text: "Positive relationships built on trust, consistency, and respect contribute to children’s confidence, development, and well-being.",
  },
  {
    icon: HandHeart,
    title: "Families Matter",
    text: "We recognize the importance of family relationships and caregivers’ experiences. Where appropriate, we value their involvement and contributions to children’s lives.",
  },
  {
    icon: Sprout,
    title: "Growing Together",
    text: "We believe meaningful experiences, learning opportunities, and positive community connections help children build confidence and realize their potential.",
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
              Every Child Has a Story. Every Story Matters.
            </h2>
            <div className="mt-6 space-y-4 text-lg text-ink/85">
              <p>Every child has unique experiences, interests, abilities, and hopes for the future.</p>
              <p className="text-base text-muted-foreground">
                At CareVolution, we believe meaningful care begins with understanding each child as an individual, not
                just the circumstances that brought them into residential care.
              </p>
              <p className="text-base text-muted-foreground">
                We are committed to creating an environment where children feel heard, recognized, encouraged, and
                supported as they discover their potential.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="stories" shape="soft" tint="sand" className="mx-auto aspect-[5/4] w-full max-w-lg" />
          </div>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6" data-reveal-stagger>
          {THEMES.map((theme, i) => (
            <li
              key={theme.title}
              className={`rounded-[2rem] border border-border bg-cream p-7 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(20,40,74,0.4)] ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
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

        <div className="mt-16 grid gap-6 rounded-[2rem] bg-sanctuary p-8 text-white sm:p-10 lg:grid-cols-12 lg:gap-10" data-reveal>
          <h3 className="text-3xl font-bold lg:col-span-4">Sharing Our Stories</h3>
          <div className="space-y-3 text-base text-white/85 lg:col-span-8">
            <p>We value the experiences and voices of children, families, employees, and community members.</p>
            <p>
              As our residence grows, we look forward to sharing updates, community initiatives, and stories that reflect
              our commitment to children&rsquo;s well-being.
            </p>
            <p className="border-t border-white/20 pt-4 text-sm text-white/75">
              We will share personal stories, photographs, or testimonials only with proper consent and privacy
              protections.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
