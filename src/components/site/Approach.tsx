import { Check, ShieldCheck } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const PRINCIPLES = [
  {
    title: "Listen and Understand",
    text: "We value listening to children and understanding their experiences, preferences, needs, and circumstances.",
  },
  {
    title: "Protect Dignity and Rights",
    text: "We are committed to treating every child with dignity and respecting their identity, privacy, rights, and individuality.",
  },
  {
    title: "Promote Safety and Well-being",
    text: "We ensure children’s safety and protection through responsible care, appropriate supervision, and a nurturing home environment.",
  },
  {
    title: "Encourage Growth and Independence",
    text: "We support opportunities for children to develop confidence, daily living skills, decision-making abilities, and greater independence suited to their developmental stage.",
  },
  {
    title: "Recognize Individual Strengths",
    text: "We believe every child has abilities, interests, and potential. We aim to create opportunities for children to discover and develop their strengths.",
  },
  {
    title: "Build Positive Relationships",
    text: "We recognize that trust, consistency, communication, and meaningful relationships foster children’s sense of security and belonging.",
  },
  {
    title: "Work Together",
    text: "We work in partnership with families, carers, professionals, and community organizations to support children’s well-being and development.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="bg-cream py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-7" data-reveal>
            <Eyebrow>Our Approach to Care</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Understanding the Child. Supporting the Individual.
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p className="text-lg text-ink/85">
                We believe meaningful care begins with understanding each child as an individual.
              </p>
              <p>
                Children should not be defined by their circumstances or need for support. They should be recognized for
                their individuality, strengths, abilities, experiences, and potential.
              </p>
              <p className="font-semibold text-ink">Our approach is guided by the following commitments:</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5" data-reveal>
            <Illustration name="approach" shape="round" tint="sage" className="mx-auto aspect-square w-full max-w-md" />
          </div>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
          {PRINCIPLES.map((item) => (
            <li key={item.title} className="rounded-[1.75rem] border border-border bg-white p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-sage-soft text-growth">
                <Check className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">{item.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-sanctuary p-6 text-white">
            <ShieldCheck className="size-8 text-white/80" aria-hidden />
            <p className="text-base leading-7 text-white/90">
              Our approach will be delivered in line with all relevant licensing, regulatory, safeguarding and
              operational requirements.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
