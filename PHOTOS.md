# 📸 Photo drop-in guide

Every image on the site is wired through **one file**: [`lib/images.ts`](lib/images.ts).
Right now they're premium stock placeholders. Here's how to swap in your real
(or Higgsfield-generated) photos.

## Steps

1. Put your photos in **`public/images/`** using the names below.
2. Open **`lib/images.ts`** and change each URL string from the Unsplash link to
   the local path, e.g.:
   ```ts
   export const heroImage = "/images/hero.jpg";
   ```
3. (Optional) Once nothing points at Unsplash anymore, delete the
   `remotePatterns` block in `next.config.mjs`.

## Shot list

| Where it shows | Variable in `lib/images.ts` | Suggested file | Ideal size / ratio |
| --- | --- | --- | --- |
| Hero background | `heroImage` | `hero.jpg` | wide, ~2000px, 16:9 — your single best finished project |
| About / Why section | `aboutImage` | `about.jpg` | vertical, ~1100px, 4:5 |
| Before/After #1 | `beforeAfter[0]` | `ba1-before.jpg`, `ba1-after.jpg` | **same camera angle**, 4:3 |
| Before/After #2 | `beforeAfter[1]` | `ba2-before.jpg`, `ba2-after.jpg` | **same camera angle**, 4:3 |
| Gallery (6 tiles) | `gallery[0…5]` | `work-1.jpg` … `work-6.jpg` | square-ish, ~900px |

## The before/after sliders — the important part

A before/after slider only looks real when **both photos are framed the same**:
stand in the same spot, same height, same zoom — shoot once before you start and
once when you finish. Then set both in `lib/images.ts`:

```ts
{
  label: "Concrete Driveway — Northern California",
  beforeSrc: "/images/ba1-before.jpg",
  afterSrc: "/images/ba1-after.jpg",
  beforeAlt: "Cracked old driveway before",
  afterAlt: "New stamped concrete driveway after",
},
```

Until you have real pairs, the placeholders fake the "before" by washing out the
"after" photo so the slider still lines up.

## Also update the labels

When you swap a gallery photo, update its `label` and `alt` in `lib/images.ts`
too, so the caption matches the picture (and helps SEO/accessibility).
