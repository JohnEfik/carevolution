import wordmark from "@/assets/brand/carevolution-wordmark.svg";

const LINKS = [
  { href: "#who-we-are", label: "Who We Are" },
  { href: "#vision", label: "Vision & Mission" },
  { href: "#values", label: "ALIVE Values" },
  { href: "#residence", label: "Children\u2019s Residence" },
  { href: "#approach", label: "Our Approach" },
  { href: "#people", label: "People & Culture" },
  { href: "#community", label: "Our Community" },
  { href: "#stories", label: "Our Stories" },
  { href: "#partnerships", label: "Partnerships" },
  { href: "#contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img src={wordmark} alt="CareVolution Residence" className="h-12 w-auto" width={178} height={48} />
          <p className="mt-5 max-w-sm font-heading text-lg italic text-sanctuary">
            A Safe Place to Grow. A Caring Place to Belong.
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-base">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-ink/80 underline-offset-4 hover:text-sanctuary hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-base text-ink/80 lg:col-span-3">
          <p className="font-semibold text-ink">CareVolution Healthcare Inc.</p>
          <p className="mt-2">7 Cottonwood Drive, Belleville, Ontario, Canada, K8N 0J3</p>
          <p className="mt-2">
            <a href="tel:+14167869937" className="font-semibold text-sanctuary underline-offset-4 hover:underline">
              +1 416 786-9937
            </a>
          </p>
          <p className="mt-1">
            <a href="mailto:info@carevolution.ca" className="font-semibold text-sanctuary underline-offset-4 hover:underline">
              info@carevolution.ca
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-muted-foreground sm:px-8">
          &copy; {new Date().getFullYear()} CareVolution Healthcare Inc. All rights reserved.
          <span className="mt-1 block sm:ml-3 sm:mt-0 sm:inline">
            Illustrations designed by{" "}
            <a
              href="https://www.freepik.com/author/macrovector"
              className="underline underline-offset-4 hover:text-sanctuary"
              rel="noopener"
            >
              macrovector / Freepik
            </a>
            .
          </span>
        </p>
      </div>
    </footer>
  );
}
