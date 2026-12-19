# LaunchFlow — Static Marketing Website

A fast, mobile-first, multi-page static website for **LaunchFlow**, built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step—ready to deploy by dragging the folder onto Netlify or Vercel.

## Folder Structure

```text
launchflow-site/
├── index.html          # Home page
├── portfolio.html      # UGC video portfolio
├── pricing.html        # Starter Pack, add-ons, monthly plans & FAQ accordion
├── about.html          # Founder story, approach & creator roster
├── terms.html          # Plain-English Terms & Conditions draft
├── README.md           # Setup & deployment guide
├── robots.txt          # Search crawler access and sitemap location
├── sitemap.xml         # Canonical URLs for search engines
├── css/
│   └── styles.css      # Shared stylesheet across all pages
├── js/
│   └── main.js         # Scroll effects, mobile menu & FAQ accordion
├── images/
│   ├── favicon.svg
│   ├── og-placeholder.jpg
│   ├── founder-placeholder.jpg
│   ├── creator-1-avatar.jpg ... creator-3-avatar.jpg
│   └── poster-creator1-1.jpg ... poster-creator3-2.jpg
└── videos/
    ├── README.txt
    └── creator1-video1.mp4 ... creator3-video2.mp4
```

## 1. Replace Placeholders (`TODO` Checklist)

Search the folder for `TODO:` in your editor (VS Code: `Ctrl+Shift+F` / `Cmd+Shift+F`) to find every spot that needs your real details:

1. **Contact details**: The phone, email, Instagram, and address are configured in the footer of every page and in the Terms contact details. Keep these locations in sync if you update them.
2. **Domain metadata**: Canonical and Open Graph URLs use `https://launchflow.co.in`; keep them, `robots.txt`, and `sitemap.xml` in sync if the domain changes.
3. **Founder & Creator Photos**:
   - Replace `images/founder-placeholder.jpg` with a real photo of Vivek (`4:5` portrait works best).
   - Replace `images/creator-1-avatar.jpg`, `creator-2-avatar.jpg`, and `creator-3-avatar.jpg` with square creator portraits.
   - Replace `images/og-placeholder.jpg` (`1200x630`) and `images/favicon.svg` if you have a custom logo mark.
4. **Creator Names, Handles & Descriptions**: Update the placeholder names (`Creator 1`, `Creator 2`, `Creator 3`) and Instagram URLs in `index.html`, `portfolio.html`, and `about.html`.
5. **Terms & Conditions (`terms.html`)**:
   - Have a qualified Indian lawyer review the draft before going live.
   - Replace `[date]`, accepted payment methods, cancellation/refund rules, jurisdiction city, and contact address.

Google search results can continue showing previously indexed titles and favicons after a deploy. Submit `https://launchflow.co.in/sitemap.xml` and request re-indexing of the homepage in Google Search Console; Google controls when refreshed results appear.

## 2. How to Add or Replace Portfolio Videos

1. Export vertical clips as **MP4 (H.264/AAC)** in **9:16** aspect ratio, around `540x960`, and use MP4 fast-start for quicker playback.
2. Save a matching 9:16 JPG thumbnail in `images/` (e.g., `images/poster-creator1-1.jpg`).
3. Keep the existing filenames in `videos/` and use `<video preload="none">` inside cards in the portfolio's `.video-grid`. The browser waits to fetch video data until playback starts.
4. For very slow mobile connections, host videos on a service with adaptive streaming to switch quality based on the viewer's bandwidth.

## 3. How to Deploy (Drag-and-Drop, Zero Build Step)

### Netlify Drop
1. Unzip `launchflow-site.zip` so you have the `launchflow-site` folder on your computer.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) (sign in or create a free account).
3. Drag and drop the `launchflow-site` folder onto the upload zone.
4. Your site will be live in seconds; connect a custom domain in **Domain management**.

### Vercel
1. Unzip `launchflow-site.zip`.
2. Install the Vercel CLI (`npm i -g vercel`) and run `vercel` inside the `launchflow-site` folder—or push the folder to a GitHub repo and import it at [vercel.com/new](https://vercel.com/new) with **Framework Preset: Other** and empty build command.
