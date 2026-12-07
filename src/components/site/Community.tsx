import { HandHeart, Home, Landmark, MapPin, MessagesSquare, Trees } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const COMMITMENTS = [
  {
    icon: MessagesSquare,
    title: "Building Relationships",
    text: "We promote open communication and respectful relationships with neighbours, families, community members, and organizations.",
  },
  {
    icon: Trees,
    title: "Community Participation",
    text: "We encourage children to participate in recreational, educational, cultural, and social activities as appropriate.",
  },
  {
    icon: Landmark,
    title: "Working With Local Services",
    text: "We prioritize connecting with community resources and service providers to support children’s needs and growth.",
  },
  {
    icon: Home,
    title: "Respecting Our Neighbourhood",
    text: "We are committed to maintaining our property responsibly, respecting neighbours, and responding promptly to community concerns.",
  },
  {
    icon: HandHeart,
    title: "Creating a Sense of Belonging",
    text: "We believe children benefit from positive connections with the people and communities around them.",
  },
];

export function Community() {
  return (
    <section id="community" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>Our Community</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Rooted in Belleville. Connected Through Care.
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p className="text-lg text-ink/85">
                We believe strong communities are built on support, collaboration, and positive relationships.
              </p>
              <p>
                CareVolution Healthcare Inc. is committed to being a responsible and respectful member of the Belleville
                community.
              </p>
              <p>
                We recognize that caring for children extends beyond the residence. It involves creating opportunities for
                children to build relationships, participate in community activities, and develop a sense of belonging.
              </p>
              <p>
                We value strong relationships with families, neighbours, schools, healthcare providers, recreational
                facilities, community organizations, and service providers.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="community" shape="round" tint="sage" className="mx-auto aspect-square w-full max-w-md" />
          </div>
        </div>

        <h3 className="mt-16 text-sm font-semibold uppercase tracking-[0.16em] text-ink/70" data-reveal>
          Our Community Commitment
        </h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6" data-reveal-stagger>
          {COMMITMENTS.map((item, i) => (
            <li
              key={item.title}
              className={`rounded-[1.75rem] border border-border bg-white p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-sage-soft text-growth">
                <item.icon className="size-5" aria-hidden />
              </span>
              <h4 className="mt-4 font-heading text-xl font-bold leading-snug text-ink">{item.title}</h4>
              <p className="mt-2 text-base leading-7 text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>

        <article
          className="mt-12 grid gap-6 rounded-[2rem] bg-sanctuary p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10"
          data-reveal
        >
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/75">
              <MapPin className="size-4" aria-hidden /> Belleville, Ontario
            </p>
            <h3 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Our Commitment to Belleville</h3>
          </div>
          <div className="space-y-4 text-base text-white/85 lg:col-span-7">
            <p>
              We aim to be more than an organization in the neighbourhood. We strive to be a responsible community member
              who values cooperation, mutual respect, and meaningful relationships.
            </p>
            <p className="font-heading text-xl font-medium leading-snug text-white">
              A strong community creates more opportunities for children to feel connected, supported, and included.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
