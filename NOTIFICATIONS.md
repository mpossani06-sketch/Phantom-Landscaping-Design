# 🔔 Get an email every time someone requests a quote

When a contractor submits the quote form, you get an **email** with their name,
company, phone, category, and item list — plus a **ready-to-send reply already
drafted for you**. Your phone's mail app pushes it instantly, so it lands like a
text alert.

It runs on **Web3Forms** (free, no account, no website domain needed).

---

## Setup (about 1 minute)

1. Go to **https://web3forms.com**.
2. Type in the inbox you want quote requests to land in and hit create — they
   email you an **access key** (a long code). No password, no signup.
3. Paste that key into **`components/Contact.tsx`** (the `WEB3FORMS_KEY`
   constant near the top), or wire it through `NEXT_PUBLIC_WEB3FORMS_KEY` in
   `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key-here
   ```
4. Rebuild/restart, submit a test from the site, and check your inbox.

That's it. Free for up to 250 submissions/month.

> The repo currently ships a placeholder Web3Forms key carried over from the
> starter. **Replace it with your own** so leads reach the right inbox and the
> allowed-domain protection matches your real domain.

---

## What the email looks like

```
Quote request: Jordan Rivera — Pipe & Tube

Name:      Jordan Rivera
Company:   Rivera Mechanical
Email:     jordan@company.com   ← reply goes straight to them
Phone:     (916) 555-0123
Category:  Pipe & Tube
Details:   Need Sch 40 PVC 2" and 3", plus DWV fittings for a 4-story rough-in.

Suggested reply:
Hi Jordan, thanks for the request — we can help with pipe & tube. Send over your
take-off or item list and we'll come back with itemized pricing and current
availability, plus what we can deliver or stage for will-call. What's your job
timeline? — Phantom Supply Co. · (916) 776-3726
```

You read it, tweak anything you want, and send. The reply auto-fills the
contact's first name and the category they picked.

---

## Notes

- For requests to come in at all, the site has to be **live on the internet**
  (deployed to Vercel or similar). Add the same `NEXT_PUBLIC_WEB3FORMS_KEY`
  under your host's environment variables.
- Until a key is set, the form still shows "Request received" but nothing is
  sent (the request is just logged) — so it's never broken, it just isn't wired
  to your inbox yet.
- An **optional server-side path** (Resend, with email-to-SMS) lives in
  `app/api/contact/route.ts` if you'd rather send from your own domain and get a
  text too. It's not wired to the form by default.
