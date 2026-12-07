import { Quote } from "lucide-react";

export function Expectations() {
  return (
    <section aria-labelledby="promise-title" className="bg-growth py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-4">
          <h2 id="promise-title" className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-white/85">
            What You Can Expect From Us
          </h2>
          <p className="mt-5 text-lg text-white/90">
            We will take time to listen, learn what matters to you, respect your choices, and work with you and the
            people important to you.
          </p>
        </div>
        <blockquote className="relative lg:col-span-8">
          <Quote className="size-12 text-white/40" aria-hidden />
          <p className="mt-4 font-heading text-4xl font-bold leading-[1.12] sm:text-5xl lg:text-6xl">
            You are a person first, not a diagnosis, a task, or a service need.
          </p>
        </blockquote>
      </div>
    </section>
  );
}
