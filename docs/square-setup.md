# Square Online setup — checklist

You already have a Square account with POS items for the stall. What is missing is a
**published Square Online store**, which is what provides a checkout URL, the Instagram
catalog sync, and a place for the site's Shop buttons to point.

Work through this in order. Steps 1–5 are yours; step 6 is mine.

---

## The distinction that matters most

Your catalog has two kinds of item, and they must be configured differently:

| | Ships? | Online store | POS |
|---|---|---|---|
| **Blends** (4) and **gift box** | yes | visible, purchasable | yes |
| **Café pours** (Mango Masala, Mystic Blue, Masala Cold Foam) | **no** | **unavailable** | yes |

A café pour is a cup of chaii handed to someone at the stall. If it is purchasable online,
somebody will eventually order one for delivery and you will have to refund it and
apologise.

**Hiding an item from navigation is not enough** — its direct URL still accepts orders. The
item has to be marked unavailable for the online sales channel, or kept off that channel
entirely.

---

## 1. Create the online store

Square Dashboard → **Online** → follow the site creation flow.

- Site name: **Got Chaii**
- You will get a free address like `gotchaii.square.site`. Take whatever handle is
  available and note the exact URL — I need it.
- A custom domain is **not** needed. `gotchaii.com` stays with the brand site; only
  checkout lives on Square. Custom domains require a paid annual plan.

## 2. Audit the existing POS items

Square Dashboard → **Items & services → Item library**.

For each existing item, decide which of the two categories above it belongs to, then:

**For the 4 blends and the gift box**
- Price: **$12.99** for each blend. Gift box price still needed.
- Enable the **online store** sales channel.
- Set **shippable**, and give each a weight (needed for shipping rates).
- Add a photo. Use the product photography already in this repo at
  `src/assets/` — `mystic-blue.jpg`, `immunity-gold.jpg`, `bollywood-masala.jpg`,
  `autumn-breeze.jpg`, `gift-box.png`.
- Note the sizes differ: Bollywood Masala is 250g, the others 100g. Price is flat
  regardless, which is intentional.

**For the café pours**
- Keep them on **POS only**.
- Explicitly set them **unavailable** on the online store channel.
- These do not need photos or weights.

## 3. Set up shipping

Square Dashboard → **Online → Settings → Shipping**.

Flat-rate is the simplest honest starting point — pick a rate that covers USPS for a
100–250g package and set a free-shipping threshold if you want to encourage multi-tin
orders. Real-time carrier rates require a paid plan.

Also confirm **pickup at the market** is offered if you want people to order online and
collect on Sunday. That is often the most useful option for a stall and costs nothing.

## 4. Publish

The store is not reachable until you publish it. After publishing, open the URL in a
private window to confirm it loads for someone who is not signed in.

**Then verify the pours are not orderable:** find a café pour's direct product URL and
confirm it cannot be added to a cart. If it can, step 2 was not applied.

## 5. Connect Instagram and TikTok

Square Dashboard → **Channels → Meta for Business → Connect**.

This syncs the catalog to Meta Commerce Manager and installs the Pixel automatically.
For a free `.square.site` subdomain, Meta domain verification is done with a **meta tag in
the site header**, not a DNS record — Square's flow handles this.

Note from the earlier research: Instagram cannot take payment for you. Checkout on
Instagram is closed beta, US-only. Product tags send people to the Square store to pay.
That is the expected behaviour, not a misconfiguration.

## 6. Send me the store URL

Once published, send me:

- The store URL (e.g. `https://gotchaii.square.site`)
- The direct URL of one product, so I can link specific blends rather than only the
  storefront
- The gift box price

I will then:
- Point the site's **Shop** button and hero CTA at the store
- Link each blend tile to its own product page
- Add a "Buy online" path from the menu page
- Keep the café pours on the site as a menu with no purchase affordance

---

## What this does not cover

Accessory SKUs (brewing gear, drinkware, gift sets, merch) are not defined yet. Once you
know what you are stocking, they get the same treatment as the blends: shippable, online
channel enabled, photographed.
