# Updating the Market Menu (`/menu`)

The drinks menu lives in a single file: **`src/data/menu.json`**. Both the
homepage **At the chaii bar** preview and the full **`/menu`** page read from
it automatically.

You have two ways to update the menu as seasons and events change.

---

## Option A — Edit on GitHub (No setup, ~1 minute)

Best when updating once a week or when a new season starts.

1. Open `src/data/menu.json` in the `gotchaii-site` GitHub repo.
2. Click the pencil icon (**Edit this file**).
3. Update what changed:
   - **Event details:** Edit `currentEvent.title`, `season`, `schedule`,
     `address`, or `note`.
   - **Toggle a drink on/off for the stall:** Change `"pouringNow": true` to
     `false` (or vice versa). Drinks set to `false` still appear in the full
     showcase under **Seasonal**.
   - **Homepage preview:** Up to 3 drinks with `"featuredOnHome": true` appear
     in the homepage **At the chaii bar** section.
   - **Optional price:** Fill in `"price": "$6.50"`. Leave `""` to hide price.
   - **Optional photo (`imageKey`):** Matches a built-in drink photo in
     `src/data/menu.ts` (`mango-masala`, `mystic-blue`, `masala-cold-foam`,
     `classic-stovetop-masala`, `immunity-gold-latte`, `autumn-breeze-chaii`).
     Omit it or leave unknown to fall back to the café trio photo.
4. Click **Commit changes…** to `main`. GitHub Actions rebuilds and publishes
   the updated menu automatically in about a minute.

> Required fields on every drink: `id`, `name`, and `notes`. The build will
> fail with a clear error message if one is left blank or a comma is missing.

---

## Option B — Live updates from a Google Sheet (Instant, from your phone)

Best if you want to flip drinks on/off or adjust prices right before or during
an event without waiting for a deploy.

### 1. Create the Google Sheet
Add a header row with these exact column names:

| name | notes | description | pouringNow | seasonTag | served | caffeine | price |
|---|---|---|---|---|---|---|---|
| Mango Masala | mango · spiced chaii · whole milk | Ripe mango layered with chilled masala chaii. | true | Signature | Iced | Caffeinated | $6.50 |

- **`pouringNow`**: `true` or `false` (`yes`/`no` also work).
- Leave **`price`** blank to hide it on the card.

### 2. Publish as CSV
In Google Sheets:
1. **File → Share → Publish to web**
2. Choose your sheet tab and select **Comma-separated values (.csv)**
3. Click **Publish** and copy the generated link

### 3. Connect it to the site
Paste that URL into `liveSheetCsvUrl` in `src/data/menu.json` and commit:

```json
"liveSheetCsvUrl": "https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
```

When a visitor opens `/menu`, the page loads the latest sheet values (falling
back cleanly to the built-in `menu.json` list if the sheet is unreachable or
blank).
