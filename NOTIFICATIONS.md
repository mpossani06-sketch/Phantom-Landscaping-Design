# 🔔 Get a text + email every time someone fills out the form

When a visitor submits the contact form, the site sends:

- a **full email** to your inbox (`NOTIFY_EMAIL`), and
- a **short text** to your phone via T-Mobile's free email-to-text gateway
  (`NOTIFY_PHONE@tmomail.net`).

It all runs through one free tool — **Resend** — which sends the mail.

---

## Setup (about 10 minutes)

### 1. Create a free Resend account

1. Go to **https://resend.com** and sign up (free — 3,000 emails/month).
2. In the dashboard: **API Keys → Create API Key**. Copy it (starts with `re_`).

### 2. Fill in `.env.local`

Open **`.env.local`** in the project and set:

```
RESEND_API_KEY=re_your_key_here
NOTIFY_EMAIL=your-email@gmail.com
NOTIFY_PHONE=9165550142          # your number, digits only
SMS_GATEWAY_DOMAIN=tmomail.net   # already correct for T-Mobile
```

Restart the dev server (`npm run dev`) and submit a test from the site.

> ⚠️ **Important for the TEXT to arrive:** carrier gateways (like T-Mobile)
> block email from unverified senders. With the default
> `onboarding@resend.dev` sender, the **email to your inbox will work**, but the
> **text may not**. To make the text reliable, do step 3.

### 3. Verify a domain so the text reliably lands (recommended)

1. In Resend: **Domains → Add Domain** (use a domain you own, e.g.
   `phantomlandscaping.com`).
2. Add the DNS records Resend shows you (at your domain registrar). Resend marks
   it **Verified** once they propagate.
3. Set the sender in `.env.local` to that domain:
   ```
   FROM_EMAIL="Phantom Leads <leads@phantomlandscaping.com>"
   ```

Don't have a domain yet? The **email notification works immediately** without
this — you can add the domain later to turn on reliable texting.

### 4. Turn it on in production (Vercel)

When the site is deployed, add the same variables in
**Vercel → your project → Settings → Environment Variables**, then redeploy.
(`.env.local` is only for your computer and is never uploaded.)

---

## Other carriers

If you ever switch carriers, just change `SMS_GATEWAY_DOMAIN`:

| Carrier   | Gateway domain      |
| --------- | ------------------- |
| T-Mobile  | `tmomail.net`       |
| AT&T      | `txt.att.net`       |
| Verizon   | `vtext.com`         |
| Sprint    | `messaging.sprintpcs.com` |

---

## Good to know

- The form **never breaks**: if the keys aren't set, the visitor still gets a
  success message and the lead is logged on the server.
- The customer **never sees** any delivery errors — those are logged for you.
- Want it to go to more than one phone/email? Tell me and I'll add it.
