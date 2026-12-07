import { Compass, Target } from "lucide-react";

export function VisionMission() {
  return (
    <section id="vision" aria-label="Our vision and mission" className="bg-growth py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <h2 className="flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-white/85 lg:col-span-3 lg:items-start lg:pt-3">
            <Compass className="size-5 shrink-0" aria-hidden />
            Our Vision
          </h2>
          <p className="font-heading text-3xl font-bold leading-[1.15] sm:text-4xl lg:col-span-9 lg:text-5xl">
            To build inclusive communities where every individual is empowered to live with safety, purpose, belonging,
            and meaningful connection in a place they can call home.
          </p>
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/25 pt-14 lg:grid-cols-12 lg:gap-10" data-reveal>
          <h2 className="flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-white/85 lg:col-span-3 lg:items-start lg:pt-3">
            <Target className="size-5 shrink-0" aria-hidden />
            Our Mission
          </h2>
          <p className="font-heading text-3xl font-bold leading-[1.15] sm:text-4xl lg:col-span-9 lg:text-5xl">
            To provide safe, supportive, and person-centred living environments where individuals of all ages and
            abilities receive compassionate care, experience dignity and respect, and are supported to grow, heal, and
            live as independently as possible within their communities.
          </p>
        </div>
      </div>
    </section>
  );
}
