# Hotel Shri Ram Restaurant – Lodging & Boarding · QR Menu

Digital QR menu for **Hotel Shri Ram Restaurant – Lodging & Boarding** (NH 4, Pune–Bengaluru Highway, Sutagatti, Belagavi district, Karnataka 591243).
Plain static site (HTML, CSS, vanilla JS) for **GitHub Pages**: no build step, no server, no external requests, no Vite or npm.

Converted from the Shree Shivneri Dhaba QR-menu template. All code (`index.html`, `css/`, `js/`) is unchanged; only data and assets were replaced.

- Restaurant details: `data/restaurant.json`
- Menu items and prices: `data/menu.json`
- Logo: `assets/logo/hotel-shri-ram-logo.svg` (temporary typographic logo, replace with the hotel's real logo when available)
- How to edit the menu: `docs/CUSTOMER_SETUP.md`

---

## What's in this version

- **Menu:** 176 dishes in 10 categories (Veg Main Course, Veg Starters & Soups, Biryani/Noodles & Rice, Roti & Indian Breads, South Indian & Snacks, Sandwiches, Thali, Papad/Salad/Raita, Sweets, Beverages), with sub-sections such as Dal & Lentils, Paneer Curries, Dosa, Soups. Names and prices are exactly as supplied in the menu table.
- **No food photos.** Dishes show as a clean printed-menu style row (dish name, dotted line, price). To add a photo later, put it in `assets/menu/` and set `"image"` on that item in `data/menu.json`.
- **Interactive:** live search, category tabs that follow your scroll, tap a dish for details, and **My Picks**: tap the heart on any dish to build a shortlist with a running total, view it in a sheet to show the waiter, saved on the guest's own phone (`js/extras.js`, `css/style.css` end section). Nothing is sent anywhere.

## STATUS: please confirm

| Item | Status |
| --- | --- |
| **Prices** | The supplied table's price column is headed **"Est. Price"**. They are entered exactly as given, but please confirm they match the real printed menu before printing the QR. |
| Veg / Non-Veg marks | Not shown (the source does not label every item). Add `"isVeg": true/false` per item to show the green/red marks and Veg filter. |
| Spellings | Kept exactly as supplied (e.g. "Akka Masoor", "Baygon Baratha", "Cuccumber Salad", "Kurma Poori [S]"). Fix any in `data/menu.json`. |
| Phone and WhatsApp | Not verified, so the Call and WhatsApp buttons are hidden. Add `phone` / `whatsapp` in `data/restaurant.json` and they appear automatically. |
| Opening hours | Not verified, left empty. |
| Logo | Temporary "SR" typographic logo. Replace the file and update `logo` in `restaurant.json`. |
| Rating, Instagram, Review link, email | Removed (they belonged to Shivneri). Add if wanted. |

**Verified:** name, address (NH 4, Pune–Bengaluru Hwy, Sutagatti 591243; Tripadvisor and magicpin listings), and the Google Maps link supplied by the owner.

---

## About the CNAME file

The original `CNAME` contained `shree-shivneri-dhaba-parcle-seva.myqrmenu.online`, the custom domain of the Shivneri client. It is not needed here, and keeping it would make this repository claim that client's domain. It was moved to `docs/CNAME.example` with a *suggested* new name (`hotel-shri-ram.myqrmenu.online`). To use it:

1. Add a DNS `CNAME` record for `hotel-shri-ram` on `myqrmenu.online` pointing to `<your-username>.github.io`.
2. Copy `docs/CNAME.example` to a file named `CNAME` in the project root and commit it (or set the domain in Settings → Pages).

Without a custom domain, the site simply runs at `https://<your-username>.github.io/<repo-name>/`.

---

## Test locally

The menu loads JSON with `fetch`, so it needs a small local server.

```bash
cd Hotel-Shri-Ram-Menu
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy to GitHub Pages

1. On github.com click **New repository**: name `Hotel-Shri-Ram-Menu`, **Public**, no README.
2. Upload the *contents* of this folder (including the hidden `.nojekyll`), or with Git:
   ```bash
   cd Hotel-Shri-Ram-Menu
   git init && git add . && git commit -m "Hotel Shri Ram QR menu"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Hotel-Shri-Ram-Menu.git
   git push -u origin main
   ```
3. **Settings → Pages → Build and deployment → Deploy from a branch → main → / (root)** → Save.
4. After 1–2 minutes open `https://<your-username>.github.io/Hotel-Shri-Ram-Menu/` on a phone and check it.
5. Put that address in `siteUrl` in `data/restaurant.json` and commit.
6. Create a **static** QR code from the final live address and test-scan it on two phones before printing.

All paths are relative, so it works at the sub-folder address with no base-path settings.
