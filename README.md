# Muslim Wedding Invitation Website (Photo-Free)

Built on the **Mahamadayaz/Ms-Engagement** SVG arch aesthetic — **100% free of person photos or cartoon illustrations** — and expanded with:

- **Hero Arch Card** with *Bismillah*, couple names, Hijri/Gregorian date, live countdown timer, and Google Calendar link
- **Blessings & Families** (*Surah Ar-Rum 30:21* + Bride & Groom family details)
- **Wedding Programme** (*Mehfil-e-Nikah*, *Dawat-e-Walima*, and optional *Mehndi* toggle) with dress codes, Google Maps buttons, and Add to Calendar
- **Venues & Directions** (with optional embedded Google Maps iframe)
- **Zero-backend WhatsApp RSVP** (opens WhatsApp with a pre-filled guest response + copy message fallback)
- **Dua & Share Footer** (*Barakallahu Lakuma*, Share on WhatsApp, Copy Invitation Link)

## How to Customize (Takes ~2 Minutes)

Open **[`config.js`](config.js)** in any text editor and update the values inside quotes:

1. **Couple names & dates:** `groomName`, `brideName`, `heroDateLine`, `heroVenueLine`, `countdownTarget`
2. **Families:** `groomFamily` and `brideFamily`
3. **Events:** Edit `events` (`Mehfil-e-Nikah`, `Dawat-e-Walima`, or uncomment `Mehndi Evening`)
4. **Maps link:** Paste each venue's Google Maps share URL into `mapsUrl` (optional: paste an embed URL into `mapEmbedUrl`)
5. **WhatsApp RSVP number:** Set `rsvp.whatsappNumber` using country code + digits only (e.g., `"919876543210"`)

You do **not** need to edit `index.html`, `index.css`, or `script.js`.

## How to Host for Free

- **Netlify Drop:** Drag the `muslim-wedding-invite` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant live link.
- **GitHub Pages:** Upload these files to a public GitHub repo → **Settings → Pages → Deploy from branch (`main`)**.
- **Vercel:** Connect the GitHub repo and deploy with no build command required.
