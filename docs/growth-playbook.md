# Got Chaii — Growth Playbook ($0 Stack)

Quick owner guide for updating promotions, gift cards, catering inquiries, blog posts, and free tools that grow sales without adding monthly fees.

---

## 1. Promo Banner, Holiday Notices & Coupon Codes
Edit **`src/data/promo.json`** (takes ~1 minute right on GitHub):

- **Show a discount code:** Create the coupon in **Square Dashboard → Online → Coupons** (e.g., `CHAI10` for 10% off), then set:
  ```json
  "code": "CHAI10",
  "message": "10% off your first online order with code"
  ```
  Visitors can tap the code to copy it straight to their clipboard.
- **Holiday or market status notice:** Change `"badge"` and `"message"` (e.g., *"Holiday Hours"* / *"Online orders shipping daily — market returns soon"*).
- **Switch back to the scrolling ticker:** Set `"enabled": false`.

---

## 2. Square eGift Cards
1. Enable eGift Cards in **Square Dashboard → Gift cards → eGift cards** ($0/mo).
2. Copy your public eGift Card URL and paste it into **`eGiftCardUrl`** in `src/data/store.ts`.
3. Commit & push — a **"Send an eGift card →"** button appears automatically in the Gifting section.

---

## 3. Catering & Private Event Inquiries (`/catering`)
By default, the `/catering` inquiry form prepares a formatted summary visitors can copy & DM to `@gotchaii` on Instagram (so zero emails ever bounce).

- **Option A (Email):** Set `contactEmail` in `src/data/store.ts` to have submissions open a pre-filled email draft.
- **Option B (Instant inbox form — free):** Create a free Formspree form and paste its URL into `cateringFormUrl` in `src/data/store.ts`.

---

## 4. Adding a New Journal Post (`/blog`)
Add a single `.md` file in `src/content/blog/` (for example `golden-milk-recipe.md`):

```markdown
---
title: "My Golden Milk Recipe"
description: "Short 1-sentence summary shown on the Journal card."
pubDate: 2027-02-01
tag: "Recipes"
readTime: "3 min read"
featuredBlend: "immunity-gold"
---

Write your post in plain Markdown here.
```

Commit to `main` and GitHub Actions publishes it automatically.

---

## 5. Free High-ROI Tools Worth Turning On
- **Cloudflare Web Analytics ($0):** In your Cloudflare Dashboard → `gotchaii.com` → **Web Analytics**, enable automatic JS injection to track page views, top pages (`/menu`, `/quiz`, `/brew`), and referrers with zero cookie banners.
- **Pirate Ship ($0/mo):** Free shipping label tool for deeply discounted USPS Ground Advantage labels — keeps your $5.99 flat shipping rate profitable.
- **Google Business Profile ($0):** Helps Got Chaii appear on Google Maps and *"Indian chai Sacramento"* searches and collect customer reviews.
