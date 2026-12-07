// Vertical tab layout adapted from "Feature Tab Switcher" (Hirael, MIT) on 21st.dev
// https://21st.dev/@mohammadshehadeh/components/feature-11
import { Building2, CalendarHeart, KeyRound, Route } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Illustration } from "./Illustration";
import { Eyebrow } from "./Eyebrow";

const FUTURE = [
  {
    value: "adult",
    icon: Building2,
    title: "Adult Residential Care",
    summary: "Supportive residential environments for adults.",
    body: "Adult Residential Care is a future area of development. Our vision is to provide supportive residential environments for adults, including individuals with developmental and intellectual disabilities. Support may include adaptive assistance with daily living, communication, life skills, personal goals, relationships, and community participation. These services will be developed subject to the required approvals, partnerships, staffing, and operational arrangements.",
  },
  {
    value: "respite",
    icon: CalendarHeart,
    title: "Residential Respite",
    summary: "Short-term support that gives caregivers time to rest.",
    body: "We intend to explore short-term residential respite services that provide temporary support to individuals and give families and caregivers time to rest. Availability will depend on the service model, staffing, approvals, and operational capacity.",
  },
  {
    value: "independent",
    icon: KeyRound,
    title: "Supported Independent Living",
    summary: "Help to live at home with the right assistance.",
    body: "Our longer-term plans include supported independent living for people who can live in their own homes or shared settings with appropriate assistance. Support may focus on daily living skills, budgeting, meal preparation, appointments, decision-making, and community participation.",
  },
  {
    value: "transitional",
    icon: Route,
    title: "Transitional Residential Care",
    summary: "Community reintegration and rebuilding routines.",
    body: "We also intend to explore transitional residential support for adults moving from federal correctional institutions back into the community. A future program may help participants rebuild routines, strengthen daily living skills, connect with housing, healthcare, employment and community resources, and work toward greater stability and independence. This service would require a distinct operating model and appropriate agreements, partnerships, and approvals.",
  },
] as const;

export function FutureServices() {
  return (
    <section id="future" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-8">
            <Eyebrow>Future Developments</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.08] text-sanctuary sm:text-5xl">
              Growing our residential services with care.
            </h2>
          </div>
          <p className="text-base text-muted-foreground lg:col-span-4">
            The Children&rsquo;s Residence is our starting point. These services are planned for the future and will
            only be offered once the right approvals and arrangements are in place.
          </p>
        </div>

        <Tabs
          defaultValue={FUTURE[0].value}
          orientation="vertical"
          className="mt-12 flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-12"
          data-reveal
        >
          <TabsList variant="line" className="w-full gap-2" aria-label="Future services">
            {FUTURE.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="h-auto w-full flex-col items-start gap-1 whitespace-normal rounded-2xl border border-transparent px-5 py-4 text-start text-ink/70 data-active:border-border data-active:bg-white data-active:text-ink group-data-vertical/tabs:after:-left-1 group-data-vertical/tabs:after:right-auto group-data-vertical/tabs:after:bg-maple"
              >
                <span className="flex items-center gap-2.5 text-base font-semibold">
                  <item.icon className="size-5 text-sanctuary" aria-hidden />
                  {item.title}
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{item.summary}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {FUTURE.map((item) => (
            <TabsContent
              key={item.value}
              value={item.value}
              className="grid gap-8 rounded-[2rem] border border-border bg-white p-7 sm:p-10 xl:grid-cols-[1fr_14rem]"
            >
              <div>
                <span className="inline-flex rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink/80">
                  Future development
                </span>
                <h3 className="mt-4 text-3xl font-bold leading-tight text-sanctuary">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{item.body}</p>
              </div>
              <Illustration name="future" shape="arch" tint="sage" className="hidden aspect-[3/4] w-full xl:block" />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
