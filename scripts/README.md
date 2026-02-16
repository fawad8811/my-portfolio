# Play Store images

To fetch app icons and screenshots from the Google Play Store and use them in the portfolio:

1. **Add apps** to `scripts/play-store-sources.json`:
   - Key: app **slug** (same as in `src/data/appsRecord.ts`, e.g. `sharjah-promotions`)
   - Value: full **Play Store URL** (e.g. `https://play.google.com/store/apps/details?id=com.app.sharjahpromotions`)

2. **Run the script:**
   ```bash
   npm run fetch-app-images
   ```
   This downloads the icon and first screenshot into `public/portfolio-apps/{slug}/` and updates `src/data/portfolio-app-images.json`.

3. The portfolio and app detail pages use these images when an app has no custom `image` set in `appsRecord`.
