# 🔔 Get an email every time someone fills out the form

When a visitor submits the contact form, you get an **email** at
phantomlandscapingdesign@gmail.com with their name, phone, project, and message
— plus a **ready-to-send reply already written for you**. Your phone's mail app
pushes it instantly, so it lands like a text alert.

It runs on **Web3Forms** (free, no account, no website domain needed).

---

## Setup (about 1 minute)

1. Go to **https://web3forms.com**.
2. Type in **phantomlandscapingdesign@gmail.com** and hit create — they email you
   an **access key** (a long code). No password, no signup.
3. Paste that key into **`.env.local`**:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key-here
   ```
   (Or just send me the key and I'll paste it in.)
4. Rebuild/restart, submit a test from the site, and check your inbox.

That's it. Free for up to 250 submissions/month.

---

## What the email looks like

```
New lead: Jane Doe — Custom Patio

Name:           Jane Doe
Email:          jane@email.com   ← reply goes straight to her
Phone:          (916) 555-0123
Project type:   Custom Patio
Message:        Looking to redo my back patio before summer.

Suggested reply:
Hi Jane, thanks so much for reaching out to Phantom Landscaping and Design —
I really appreciate it! I'd love to help with your custom patio. The best next
step is a quick, free on-site visit so I can take exact measurements and get you
a precise quote. What days or times work best for you this week or next?
Looking forward to it. — Mustafa, Phantom Landscaping & Design · (916) 776-3726
```

You read it, tweak anything you want, and send. The reply auto-fills the
customer's name and the project they picked.

---

## Notes

- For leads to come in at all, the site has to be **live on the internet**
  (deployed to Vercel). On Vercel, add the same `NEXT_PUBLIC_WEB3FORMS_KEY` under
  Settings → Environment Variables.
- Until the key is set, the form still shows "Request received" but nothing is
  sent (the lead is just logged) — so it's never broken, it just isn't wired to
  your inbox yet.
- Want real **SMS texts** too (not just email) later? That's a bigger setup
  (texting service + a website domain). Just ask and I'll add it.
