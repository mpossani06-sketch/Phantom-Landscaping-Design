"use client";

import { useState, type FormEvent } from "react";
import { contact, categoryOptions, brand } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneIcon, MailIcon, PinIcon, ClockIcon, CheckIcon } from "@/components/ui/icons";

// Web3Forms access key (https://web3forms.com). This is a PUBLIC key by design —
// safe to commit; abuse is blocked by the allowed-domain setting in the
// Web3Forms dashboard, not by keeping it secret.
// TODO: replace with the key for the Phantom Supply Co. account + domain.
const WEB3FORMS_KEY = "4edb0bb8-2872-4ce0-a588-1adc5d49243b";

// A ready-to-send reply drafted for every quote request, so whoever works the
// counter never stares at a blank box. Merges the contact's first name + need.
function suggestedReply(d: Record<string, FormDataEntryValue>) {
  const first = String(d.name || "").trim().split(/\s+/)[0] || "there";
  const cat = d.category ? String(d.category).toLowerCase() : "your order";
  return `Hi ${first}, thanks for the request — we can help with ${cat}. Send over your take-off or item list and we'll come back with itemized pricing and current availability, plus what we can deliver or stage for will-call. What's your job timeline? — ${brand.name} · ${contact.phone}`;
}

export function Contact({ defaultCategory = "" }: { defaultCategory?: string }) {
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
        console.warn("[contact] Web3Forms key not set — request not sent:", data);
      } else {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Quote request: ${data.name || "Website"}${data.category ? " — " + data.category : ""}`,
            from_name: `${brand.name} Website`,
            name: data.name,
            company: data.company,
            email: data.email,
            phone: data.phone,
            category: data.category,
            message: data.message,
            suggested_reply: suggestedReply(data),
            botcheck: "",
          }),
        });
        const json = await res.json().catch(() => null);
        if (!json?.success) {
          throw new Error(json?.message || "Couldn't send right now. Please call the counter.");
        }
      }

      form.reset();
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't send right now — please call or email us instead.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-ink placeholder:text-ink/40 transition-colors focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/25";

  return (
    <section id="contact" className="bg-concrete py-24 sm:py-28">
      <div className="container-px grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Left: pitch + counter details */}
        <Reveal>
          <span className="kicker mb-5">Request a Quote</span>
          <h2 className="section-title text-ink sm:text-5xl">
            Send the take-off.
            <span className="block text-steel">We&apos;ll price it today.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/60">
            Give us a list, a spec section, or a photo of the fitting — however&apos;s
            fastest. You&apos;ll get itemized pricing and real availability back,
            not a runaround.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-steel/10 text-steel transition-colors group-hover:bg-steel group-hover:text-white">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-ink/45">
                    Counter — call or text
                  </span>
                  <span className="block text-lg font-bold text-ink">{contact.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-steel/10 text-steel transition-colors group-hover:bg-steel group-hover:text-white">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-ink/45">
                    Email
                  </span>
                  <span className="block text-lg font-bold text-ink">{contact.email}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-steel/10 text-steel">
                <PinIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-ink/45">
                  Will-call counter
                </span>
                <span className="block text-lg font-bold text-ink">
                  {contact.address.line1}, {contact.address.city}, {contact.address.state}{" "}
                  {contact.address.zip}
                </span>
              </span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-steel/10 text-steel">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-ink/45">
                  Counter hours
                </span>
                <span className="block text-sm font-semibold text-ink">
                  {contact.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
                </span>
              </span>
            </li>
          </ul>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-ink/10 bg-white p-7 shadow-xl shadow-black/5 sm:p-9">
            {submitted ? (
              <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-steel text-white">
                  <CheckIcon className="h-8 w-8" />
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink">
                  Request received
                </h3>
                <p className="mt-3 max-w-sm text-ink/60">
                  Thanks — we&apos;ll come back with pricing and availability, usually
                  the same business day. For a hot job, call the counter and we&apos;ll
                  jump on it.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn-dark mt-8">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                      Name
                    </label>
                    <input id="name" name="name" type="text" required placeholder="Jordan Rivera" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-semibold text-ink">
                      Company
                    </label>
                    <input id="company" name="company" type="text" placeholder="Rivera Mechanical" className={inputClass} />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" placeholder="(916) 555-0123" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required placeholder="jordan@company.com" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor="category" className="mb-2 block text-sm font-semibold text-ink">
                    What do you need?
                  </label>
                  <select id="category" name="category" required defaultValue={defaultCategory} className={inputClass}>
                    <option value="" disabled>
                      Select a category…
                    </option>
                    {categoryOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">
                    Your list / details
                  </label>
                  <textarea id="message" name="message" rows={4} placeholder="Paste a take-off, list sizes and quantities, or describe the job and timeline…" className={`${inputClass} resize-none`} />
                </div>

                {error && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={submitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
                  {submitting ? "Sending…" : "Send Quote Request"}
                </button>
                <p className="text-center text-xs text-ink/45">
                  Contractor accounts welcome. We typically reply the same business day.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
