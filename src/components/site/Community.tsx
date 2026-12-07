import { Check, MapPin } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const COLLAB = [
  "Coordinating appropriate care and support.",
  "Connecting individuals and families with relevant community resources.",
  "Supporting continuity of care.",
  "Sharing knowledge and professional expertise.",
  "Promoting inclusive and accessible services.",
  "Strengthening community relationships.",
];

export function Community() {
  return (
    <section id="community" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow>Our Community</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl lg:text-[3.5rem]">
              Rooted in Communities. Connected Through Care.
            </h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground">
              <p className="text-lg text-ink/85">
                We believe strong communities are built when people have access to the support, relationships, and
                opportunities they need to live meaningful lives.
              </p>
              <p>
                CareVolution Healthcare Inc. is based at 7 Cottonwood Drive, Belleville, Ontario, K8N 0J3. We want to be
                a responsible part of this community and build relationships with local people, families,
                organizations, and services. As we grow, we aim to build those same connections in every community we
                serve.
              </p>
              <p>
                We recognize that care does not happen in isolation. It is connected to neighbourhoods, families,
                community organizations, local resources, and the places where people gather, learn, and participate.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <Illustration name="community" shape="round" tint="sage" className="mx-auto aspect-square w-full max-w-md" />
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <article className="rounded-[2rem] bg-white p-8 sm:p-10 lg:col-span-5" data-reveal>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-growth">
              <MapPin className="size-4" aria-hidden /> Belleville, Ontario
            </p>
            <h3 className="mt-4 text-3xl font-bold leading-tight text-ink">Belleville: A Community of Connection</h3>
            <div className="mt-4 space-y-4 text-base text-muted-foreground">
              <p>
                Belleville offers a range of community spaces and resources that contribute to recreation, wellness, and
                social connection.
              </p>
              <p>
                One recognizable community landmark is the Quinte Sports &amp; Wellness Centre, which represents the
                importance of accessible recreation, physical activity, wellness, and community participation.
              </p>
              <p>
                We recognize the importance of community spaces in promoting healthy living, social participation, and a
                sense of belonging. Our commitment is to support individuals not only within their care environments but
                also in maintaining meaningful connections with the wider community.
              </p>
            </div>
            <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
              The Quinte Sports &amp; Wellness Centre is referenced as a community landmark. This reference does not imply
              a formal partnership, affiliation, or endorsement.
            </p>
          </article>

          <article id="partnerships" className="rounded-[2rem] bg-sanctuary p-8 text-white sm:p-10 lg:col-span-7" data-reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/75">Partnerships &amp; Collaboration</p>
            <h3 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Working Together for Better Care</h3>
            <div className="mt-4 space-y-4 text-base text-white/85">
              <p>
                Good care is rarely the work of one person. It grows when people communicate and work together. People
                may receive support from family members, care workers, healthcare professionals, and community
                organizations. When these people communicate and understand their roles, support can be more consistent.
              </p>
              <p>
                CareVolution values relationships built on mutual respect, shared responsibility, transparency, and a
                common commitment to improving the well-being of individuals and communities.
              </p>
            </div>
            <p className="mt-6 font-semibold">We recognize the importance of collaboration in:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {COLLAB.map((item) => (
                <li key={item} className="flex gap-3 text-base text-white/90">
                  <Check className="mt-1 size-4 shrink-0 text-sage-soft" aria-hidden />
                  <span>{item.replace(/\.$/, "")}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base text-white/85">
              We welcome conversations with organizations and professionals who believe care should be respectful,
              practical, inclusive, and centred on people.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-sanctuary transition-colors hover:bg-cream"
            >
              Talk to us about partnering
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
