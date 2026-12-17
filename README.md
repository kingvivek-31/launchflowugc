# LaunchFlow — Static Marketing Website

A fast, mobile-first, multi-page static website for **LaunchFlow**, built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step—ready to deploy by dragging the folder onto Netlify or Vercel.

## Folder Structure

```text
launchflow-site/
├── index.html          # Home page
├── portfolio.html      # Filterable creator video portfolio
├── pricing.html        # Starter Pack, add-ons, monthly plans & FAQ accordion
├── about.html          # Founder story, approach & creator roster
├── terms.html          # Plain-English Terms & Conditions draft
├── README.md           # Setup & deployment guide
├── css/
│   └── styles.css      # Shared stylesheet across all pages
├── js/
│   └── main.js         # Mobile menu, creator filter tabs, lazy video loader & FAQ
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

1. **WhatsApp number**: Replace `91XXXXXXXXXX` and `+91 XXXXX XXXXX` across all 5 HTML files with your 10-digit Indian mobile number (keep the `91` country code).
2. **Email & Instagram**: Replace `hello@launchflow-placeholder.in` and `@launchflow_placeholder` in the footer of all 5 HTML files and in `terms.html`.
3. **Domain URL for Open Graph tags**: After deploying, replace `https://yourdomain.com` in the `<meta property="og:...">` tags across all 5 HTML files.
4. **Founder & Creator Photos**:
   - Replace `images/founder-placeholder.jpg` with a real photo of Vivek (`4:5` portrait works best).
   - Replace `images/creator-1-avatar.jpg`, `creator-2-avatar.jpg`, and `creator-3-avatar.jpg` with square creator portraits.
   - Replace `images/og-placeholder.jpg` (`1200x630`) and `images/favicon.svg` if you have a custom logo mark.
5. **Creator Names, Handles & Descriptions**: Update the placeholder names (`Creator 1`, `Creator 2`, `Creator 3`) and Instagram URLs in `index.html`, `portfolio.html`, and `about.html`.
6. **Terms & Conditions (`terms.html`)**:
   - Have a qualified Indian lawyer review the draft before going live.
   - Replace `[date]`, accepted payment methods, cancellation/refund rules, jurisdiction city, and contact address.

## 2. How to Add or Replace Portfolio Videos

1. Export your vertical UGC clips as **MP4 (H.264)** in **9:16** aspect ratio (e.g., `720x1280` or `1080x1920`, compressed under 10–15 MB so they load smoothly on mobile).
2. Save a matching 9:16 JPG thumbnail in `images/` (e.g., `images/poster-creator1-1.jpg`).
3. Drop the `.mp4` files into `videos/` using the existing filenames (`creator1-video1.mp4`, etc.)—or add a new `<article class="video-card">` block inside the matching `<section class="creator-group">` in `portfolio.html`.
4. Videos are lazy-loaded automatically via `js/main.js` (`IntersectionObserver`) using `<source data-src="videos/...">` so pages stay fast on mobile.

## 3. How to Deploy (Drag-and-Drop, Zero Build Step)

### Netlify Drop
1. Unzip `launchflow-site.zip` so you have the `launchflow-site` folder on your computer.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) (sign in or create a free account).
3. Drag and drop the `launchflow-site` folder onto the upload zone.
4. Your site will be live in seconds; connect a custom domain in **Domain management**.

### Vercel
1. Unzip `launchflow-site.zip`.
2. Install the Vercel CLI (`npm i -g vercel`) and run `vercel` inside the `launchflow-site` folder—or push the folder to a GitHub repo and import it at [vercel.com/new](https://vercel.com/new) with **Framework Preset: Other** and empty build command.
