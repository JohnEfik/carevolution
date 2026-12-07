import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const VALUES = [
  {
    letter: "A",
    name: "Accountability",
    text: "We do what we say we will do. We are honest about our decisions, take responsibility when things go wrong, and work to earn the trust of the people and families we serve.",
    tone: "bg-sanctuary text-white",
  },
  {
    letter: "L",
    name: "Leadership",
    text: "Leadership means setting a good example, making thoughtful decisions, speaking up when something needs to change, and helping others provide better care.",
    tone: "bg-white text-ink",
  },
  {
    letter: "I",
    name: "Inclusion",
    text: "We welcome people with different abilities, identities, cultures, and experiences. We work to remove barriers so people can take part, feel accepted, and belong.",
    tone: "bg-sage-soft text-ink",
  },
  {
    letter: "V",
    name: "Value Every Individual",
    text: "We see the person before the need for support. We listen to their wishes, respect their rights and identity, and involve them in decisions about their own lives.",
    tone: "bg-white text-ink",
  },
  {
    letter: "E",
    name: "Excellence",
    text: "We keep learning and improving. We aim to provide safe, dependable, thoughtful care and to act when something can be done better.",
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
              The Values We Put Into Action
            </h2>
            <p className="mt-6 text-lg text-ink/85">
              Our ALIVE values are a promise about how we will work: with responsibility, thoughtful leadership,
              inclusion, respect for each person, and a commitment to doing things well.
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
          Our values are visible in what we do every day, not only in what we say.
        </p>
      </div>
    </section>
  );
}
