import { MapPin, Phone, Send } from "lucide-react";
import { Eyebrow } from "./Eyebrow";

// Form submissions are delivered by FormSubmit to this inbox.
// TODO: confirm the official general inquiries address (the content document still lists it as a placeholder).
const FORM_ENDPOINT = "https://formsubmit.co/info@carevolution.ca";

const INQUIRIES = [
  "Looking for support",
  "The Children\u2019s Residence",
  "Careers",
  "Partnerships",
  "Sharing my story",
  "Something else",
];

const field =
  "mt-2 block w-full min-w-0 rounded-xl border border-input bg-white px-4 py-3 text-base text-ink placeholder:text-ink/40 transition-shadow focus:border-sanctuary focus:outline-none focus:ring-4 focus:ring-sanctuary/20";

export function Contact() {
  return (
    <section id="contact" className="relative bg-sanctuary text-white">
      <svg className="absolute -top-px left-0 h-10 w-full text-beige sm:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0h1440v52c-240-32-480-36-720-20S240 76 0 40z" />
      </svg>
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-36">
        <div className="lg:col-span-5" data-reveal>
          <Eyebrow light>Contact Us</Eyebrow>
          <h2 className="mt-5 text-5xl font-bold leading-[1.05] sm:text-6xl">Let&rsquo;s Connect</h2>
          <div className="mt-6 space-y-4 text-lg text-white/85">
            <p>
              Are you looking for support, interested in working with us, or exploring a partnership? We would be glad to
              hear from you.
            </p>
            <p className="text-base">
              Tell us what you are looking for. We will listen and help you understand whether our services may be a
              good fit.
            </p>
          </div>

          <address className="mt-10 space-y-5 not-italic">
            <p className="font-heading text-xl font-bold">CareVolution Healthcare Inc.</p>
            <p className="flex gap-3 text-base text-white/90">
              <MapPin className="mt-1 size-5 shrink-0" aria-hidden />
              <span>
                7 Cottonwood Drive
                <br />
                Belleville, Ontario, Canada
                <br />
                K8N 0J3
              </span>
            </p>
            <p className="flex items-center gap-3 text-base">
              <Phone className="size-5 shrink-0" aria-hidden />
              <a href="tel:+14167899937" className="font-semibold underline-offset-4 hover:underline">
                416-789-9937
              </a>
            </p>
          </address>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <form
            action={FORM_ENDPOINT}
            method="POST"
            className="rounded-[2rem] bg-cream p-7 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:p-10"
          >
            <h3 className="text-3xl font-bold text-sanctuary">Contact Form</h3>
            <p className="mt-2 text-sm text-muted-foreground">Fields marked * are required.</p>

            <input type="hidden" name="_subject" value="New enquiry from the CareVolution website" />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="text-sm font-semibold">
                  Full Name *
                </label>
                <input id="name" name="Full Name" type="text" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold">
                  Email Address *
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" className={field} />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold">
                  Telephone Number <span className="font-normal text-muted-foreground">(Optional)</span>
                </label>
                <input id="phone" name="Telephone" type="tel" autoComplete="tel" className={field} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inquiry" className="text-sm font-semibold">
                  Nature of Inquiry *
                </label>
                <select id="inquiry" name="Nature of Inquiry" required defaultValue="" className={field}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {INQUIRIES.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-semibold">
                  Message *
                </label>
                <textarea id="message" name="Message" rows={5} required className={`${field} resize-y`} />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-maple px-8 text-base font-semibold text-white transition-colors duration-200 hover:bg-maple-deep sm:w-auto"
            >
              Submit
              <Send className="size-4" aria-hidden />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
