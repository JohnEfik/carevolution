import { Eyebrow } from "./Eyebrow";

export function ClosingCommitment() {
  return (
    <section aria-labelledby="closing-title" className="bg-beige py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16" data-reveal>
        <div className="lg:col-span-6">
          <Eyebrow>Our Commitment</Eyebrow>
          <h2
            id="closing-title"
            className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]"
          >
            A safe place to grow. A supportive place to belong.
          </h2>
        </div>
        <div className="space-y-4 text-base text-muted-foreground lg:col-span-6 lg:pt-12">
          <p className="text-lg text-ink/85">
            At CareVolution Healthcare Inc., we believe every child deserves to feel safe, respected, valued, and
            supported.
          </p>
          <p>
            We are committed to building a home where children can grow, experience meaningful relationships, and feel a
            genuine sense of belonging.
          </p>
          <p>
            Through compassionate care, responsible leadership, dedicated employees, and positive community relationships,
            we strive to make a meaningful difference in children&rsquo;s lives.
          </p>
        </div>
      </div>
    </section>
  );
}
