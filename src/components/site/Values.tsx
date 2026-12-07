import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const VALUES = [
  {
    letter: "A",
    name: "Accountability",
    text: "We keep our commitments, take responsibility for our actions, act with honesty, and work to earn the trust of clients, families, and those we serve.",
    tone: "bg-sanctuary text-white",
  },
  {
    letter: "L",
    name: "Leadership",
    text: "We lead by example, make considered decisions, take responsibility, and encourage others to uphold the standards of care and professionalism we expect of ourselves.",
    tone: "bg-white text-ink",
  },
  {
    letter: "I",
    name: "Inclusion",
    text: "We welcome clients of all backgrounds, cultures, abilities, identities, and experiences. Our goal is to ensure every client feels included, accepted, and respected.",
    tone: "bg-sage-soft text-ink",
  },
  {
    letter: "V",
    name: "Value Every Individual",
    text: "We see the client before the need for support. We listen, respect individual rights and identity, recognize strengths, and encourage participation in decisions appropriate to each client’s age and development.",
    tone: "bg-white text-ink",
  },
  {
    letter: "E",
    name: "Excellence",
    text: "We believe good care requires continuous learning and improvement. We are committed to providing safe, dependable care and strengthening our practices as opportunities arise.",
    tone: "bg-growth text-white",
  },
];

export function Values() {
  return (
    <section id="values" className="bg-sand py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <Eyebrow>Our Core Values: ALIVE</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              The Values that guide how we care.
            </h2>
            <p className="mt-6 text-lg text-ink/85">
              Our values shape how we make decisions, treat people, deliver services, and work together. ALIVE is the
              foundation of our culture and our commitment to care.
            </p>
            <Illustration name="values" shape="soft" tint="cream" className="mt-10 hidden aspect-[5/4] w-full lg:block" />
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7" data-reveal-stagger>
            {VALUES.map((value, i) => (
              <li
                key={value.letter}
                className={`group relative overflow-hidden rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 ${value.tone} ${
                  i === 0 ? "sm:col-span-2" : ""
                } ${i === 2 ? "sm:translate-y-8" : ""}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-6 font-heading text-[8.5rem] font-bold leading-none opacity-15"
                >
                  {value.letter}
                </span>
                <h3 className="relative flex items-baseline gap-3 text-2xl font-bold">
                  <span className="font-heading text-4xl">{value.letter}</span>
                  <span className="sr-only">for</span>
                  {value.name}
                </h3>
                <p className="relative mt-3 text-base leading-7 opacity-90">{value.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-20 text-center font-heading text-2xl font-medium text-sanctuary sm:text-3xl" data-reveal>
          Our values are reflected in our daily actions, not just our words.
        </p>
      </div>
    </section>
  );
}
