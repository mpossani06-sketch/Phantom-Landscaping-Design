"use client";

import { useState, type FormEvent } from "react";
import { contact, categoryOptions, brand } from "@/lib/data";
import { PhoneIcon, MailIcon, PinIcon, ClockIcon, CheckIcon } from "@/components/ui/icons";

// Web3Forms access key (https://web3forms.com). This is a PUBLIC key by design —
// safe to commit; abuse is blocked by the allowed-domain setting in the
// Web3Forms dashboard, not by keeping it secret.
// TODO: replace with the key for the Phantom Supply Co. account + domain.
const WEB3FORMS_KEY = "4edb0bb8-2872-4ce0-a588-1adc5d49243b";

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
    "w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-ink placeholder:text-ink/35 transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

  const details = [
    { icon: PhoneIcon, label: "Counter — call or text", value: contact.phone, href: `tel:${contact.phone.replace(/[^0-9]/g, "")}` },
    { icon: MailIcon, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    {
      icon: PinIcon,
      label: "Will-call counter",
      value: `${contact.address.line1}, ${contact.address.city}, ${contact.address.state} ${contact.address.zip}`,
    },
  ];

  return (
    <section id="contact" className="bg-white">
      <div className="container-px grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
        {/* Left: details */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Send the take-off. We&apos;ll price it today.
          </h2>
          <p className="mt-4 max-w-md text-lg text-ink/60">
            Give us a list, a spec section, or a photo of the fitting — however&apos;s
            fastest. You&apos;ll get itemized pricing and real availability back,
            not a runaround.
          </p>

          <ul className="mt-8 space-y-4">
            {details.map((d) => {
              const inner = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-ink/45">
                      {d.label}
                    </span>
                    <span className="block font-semibold text-ink">{d.value}</span>
                  </span>
                </>
              );
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a href={d.href} className="flex items-center gap-3.5 hover:text-brand">
                      {inner}
                    </a>
                  ) : (
                    <span className="flex items-center gap-3.5">{inner}</span>
                  )}
                </li>
              );
            })}
            <li className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                <ClockIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-wide text-ink/45">
                  Counter hours
                </span>
                <span className="block text-sm font-medium text-ink">
                  {contact.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
                </span>
              </span>
            </li>
          </ul>
        </div>

        {/* Right: form */}
        <div className="card p-6 sm:p-8">
          {submitted ? (
            <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                <CheckIcon className="h-7 w-7" />
              </span>
              <h3 className="text-xl font-bold text-ink">Request received</h3>
              <p className="mt-3 max-w-sm text-ink/60">
                Thanks — we&apos;ll come back with pricing and availability, usually
                the same business day. For a hot job, call the counter and we&apos;ll
                jump on it.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary mt-6">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">Name</label>
                  <input id="name" name="name" type="text" required placeholder="Jordan Rivera" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-ink">Company</label>
                  <input id="company" name="company" type="text" placeholder="Rivera Mechanical" className={inputClass} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">Phone</label>
                  <input id="phone" name="phone" type="tel" placeholder="(916) 555-0123" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">Email</label>
                  <input id="email" name="email" type="email" required placeholder="jordan@company.com" className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-ink">What do you need?</label>
                <select id="category" name="category" required defaultValue={defaultCategory} className={inputClass}>
                  <option value="" disabled>Select a category…</option>
                  {categoryOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">Your list / details</label>
                <textarea id="message" name="message" rows={4} placeholder="Paste a take-off, list sizes and quantities, or describe the job and timeline…" className={`${inputClass} resize-none`} />
              </div>

              {error && (
                <p className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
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
      </div>
    </section>
  );
}
