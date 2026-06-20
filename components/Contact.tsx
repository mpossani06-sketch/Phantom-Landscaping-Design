"use client";

import { useState, type FormEvent } from "react";
import { contact, projectTypes } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneIcon, MailIcon, PinIcon, CheckIcon } from "@/components/ui/icons";

// Web3Forms access key (https://web3forms.com). This is a PUBLIC key by design
// — it's safe to commit; abuse is prevented by the allowed-domain setting in
// the Web3Forms dashboard, not by keeping the key secret.
const WEB3FORMS_KEY = "4edb0bb8-2872-4ce0-a588-1adc5d49243b";

// A polished, ready-to-send reply drafted for every lead, so you never stare
// at a blank text box. Merges the customer's first name + project type.
function suggestedReply(d: Record<string, FormDataEntryValue>) {
  const first = String(d.name || "").trim().split(/\s+/)[0] || "there";
  const proj = d.projectType ? String(d.projectType).toLowerCase() : "project";
  return `Hi ${first}, thanks so much for reaching out to Phantom Landscaping and Design — I really appreciate it! I'd love to help with your ${proj}. The best next step is a quick, free on-site visit so I can take exact measurements and get you a precise quote. What days or times work best for you this week or next? Looking forward to it. — Mustafa, Phantom Landscaping & Design · ${contact.phone}`;
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      if (!WEB3FORMS_KEY) {
        // Key not added yet — accept the lead so the form is never broken.
        console.warn("[contact] NEXT_PUBLIC_WEB3FORMS_KEY not set — lead not sent:", data);
      } else {
        // Web3Forms emails the lead (plus the drafted reply) to the owner.
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New lead: ${data.name || "Website"}${data.projectType ? " — " + data.projectType : ""}`,
            from_name: "Phantom Website",
            name: data.name,
            email: data.email,
            phone: data.phone,
            project_type: data.projectType,
            message: data.message,
            suggested_reply: suggestedReply(data),
            botcheck: "",
          }),
        });
        const json = await res.json().catch(() => null);
        if (!json?.success) {
          throw new Error(json?.message || "Couldn't send right now. Please call or text us.");
        }
      }

      form.reset();
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't send right now — please call or text us instead.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3.5 text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-turf focus:outline-none focus:ring-2 focus:ring-turf/25";

  return (
    <section id="contact" className="edge-top bg-bone py-24 sm:py-32">
      <div className="container-px grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Left: pitch + contact details */}
        <Reveal>
          <span className="kicker mb-5">Get a Quote</span>
          <h2 className="section-title text-charcoal sm:text-5xl">
            Let&apos;s build something
            <span className="block text-turf">worth staring at.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-charcoal/60">
            Prefer to talk it through? Reach out directly, or build your project
            above and send it over as a quote.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a
                href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turf/10 text-turf transition-colors group-hover:bg-turf group-hover:text-bone">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-charcoal/45">
                    Call or text
                  </span>
                  <span className="block text-lg font-bold text-charcoal">
                    {contact.phone}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turf/10 text-turf transition-colors group-hover:bg-turf group-hover:text-bone">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-charcoal/45">
                    Email
                  </span>
                  <span className="block text-lg font-bold text-charcoal">
                    {contact.email}
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-turf/10 text-turf">
                <PinIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-charcoal/45">
                  Service area
                </span>
                <span className="block text-lg font-bold text-charcoal">
                  Northern California
                </span>
              </span>
            </li>
          </ul>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-charcoal/10 bg-white p-7 shadow-xl shadow-black/5 sm:p-9">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-turf text-bone">
                  <CheckIcon className="h-8 w-8" />
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-charcoal">
                  Request received
                </h3>
                <p className="mt-3 max-w-sm text-charcoal/60">
                  Thanks for reaching out to Phantom. We&apos;ll be in touch
                  shortly to talk through your project.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-dark mt-8"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-charcoal">
                      Name
                    </label>
                    <input id="name" name="name" type="text" required placeholder="Jane Doe" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-charcoal">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" placeholder="(916) 555-0123" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-charcoal">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required placeholder="jane@email.com" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="projectType" className="mb-2 block text-sm font-semibold text-charcoal">
                    Project type
                  </label>
                  <select id="projectType" name="projectType" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select a project type…
                    </option>
                    {projectTypes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-charcoal">
                    Tell us about your space
                  </label>
                  <textarea id="message" name="message" rows={4} placeholder="Approx. size, what you're picturing, timeline…" className={`${inputClass} resize-none`} />
                </div>

                {error && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending…" : "Request My Free Quote"}
                </button>
                <p className="text-center text-xs text-charcoal/45">
                  No spam, no pressure. We typically reply within one business day.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
