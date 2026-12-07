// Numbered list layout adapted from "Services List" by balick on 21st.dev
// https://21st.dev/@balick/components/services-01
import { Eyebrow } from "./Eyebrow";

const COMMITMENTS = [
  { title: "Safety and Well-being", text: "Creating a secure home where children feel cared for." },
  {
    title: "Individualized Care",
    text: "Recognizing each child’s circumstances, abilities, strengths, and developmental needs.",
  },
  {
    title: "Personal Growth",
    text: "Building confidence, independence, positive relationships, and essential life skills.",
  },
  {
    title: "Dignity and Inclusion",
    text: "Recognizing every child’s humanity, identity, culture, rights, and individuality.",
  },
  {
    title: "Meaningful Connections",
    text: "Supporting positive relationships with families, carers, professionals, and the wider community as appropriate.",
  },
];

export function Commitment() {
  return (
    <section id="commitment" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7">
            <Eyebrow>Our Commitment to Children</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              A Home Built Around What Matters Most
            </h2>
          </div>
          <div className="space-y-4 text-base text-muted-foreground lg:col-span-5 lg:pt-14">
            <p>
              We understand that for families, carers, and referring professionals, the decision to place a child in
              residential care is significant.
            </p>
            <p>
              We are committed to creating an environment where children are respected, families are valued as
              partners, and service providers are welcomed as collaborators.
            </p>
          </div>
        </div>

        <ol className="mt-16 divide-y divide-border border-y border-border" data-reveal-stagger>
          {COMMITMENTS.map((item, index) => (
            <li
              key={item.title}
              className="group grid grid-cols-1 gap-3 py-8 sm:grid-cols-[3.5rem_1fr] sm:gap-6 lg:grid-cols-[4rem_1fr_1.4fr] lg:items-baseline lg:gap-10"
            >
              <span className="font-heading text-2xl font-bold text-sage">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-heading text-2xl font-bold leading-tight text-ink transition-colors group-hover:text-sanctuary sm:text-3xl">
                {item.title}
              </h3>
              <p className="text-base leading-7 text-muted-foreground sm:col-start-2 lg:col-start-auto">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
