import { Check } from "lucide-react";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const FOCUS = [
  "Childcare and early childhood development.",
  "Safe and supportive care environments.",
  "Family-centred support.",
  "Child development and well-being.",
  "Foster care services, where appropriately licensed and authorized.",
  "Collaboration with families and community service providers.",
];

export function FamilyServices() {
  return (
    <section id="family" className="bg-beige py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div data-reveal>
            <Eyebrow>Child &amp; Family Services</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl">
              Every child matters. Every family deserves support.
            </h2>
            <p className="mt-6 text-lg text-ink/85">
              Children need safety, care, encouragement, and room to grow. Families also need to be heard and supported.
              Our Child and Family Services focus on children&rsquo;s well-being and development, strong relationships,
              and practical support that responds to each family&rsquo;s circumstances.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal-stagger>
            {FOCUS.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-cream p-4 text-base text-ink/85">
                <Check className="mt-0.5 size-5 shrink-0 text-growth" aria-hidden />
                <span>{item.replace(/\.$/, "")}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-4 border-sage pl-5 text-base text-muted-foreground" data-reveal>
            Supporting a child also means listening to and working with the family and the wider circle of people who
            care about that child.
          </p>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6" data-reveal>
          <Illustration name="family" shape="round" tint="sage" className="mx-auto aspect-square w-full max-w-lg" />
        </div>
      </div>
    </section>
  );
}
