# Robert Albert — Public Portfolio & Engineering Showcase Website

A zero-dependency, fast static portfolio and build journal showcasing **15 Completed Case Studies**, **8 Active Lab Projects**, **7 R&D Concepts**, and an **Art & Creative Archive** (Original Urdu Poetry in RTL Nastaliq, Cinematography, and 25x Award-Winning Photography).

---

## Folder Structure

```text
portfolio-website/
├── index.html          # Main semantic HTML5 layout & modals
├── styles.css          # Dark / Light responsive editorial theme
├── app.js              # Filtering, search, case-study modal & Author Studio
├── data/
│   ├── projects.js     # Profile config, services & all 30 technical entries
│   └── art.js          # Urdu Poetry, Cinematography & Photography entries
└── README.md           # Maintenance & free deployment guide
```

---

## 1. How to Preview Locally

- **Instant Preview (No Server Required):** Simply double-click `index.html` in File Explorer to open it in Chrome or Edge.
- **Local Dev Server (Optional):**
  ```powershell
  cd "C:\Users\Robert Albert\.gemini\antigravity\scratch\portfolio-website"
  python -m http.server 8080
  ```
  Then visit `http://localhost:8080`.

---

## 2. How to Add Future Projects, Categories, or Urdu Poems

You have **two easy ways** to add new work in the future:

### Option A — Visual "+ Author Mode" Button (Built Into the Website Footer)
1. Scroll to the bottom footer of the website and click **`+ Author Mode: Add Project or Poem`**.
2. Fill out the **New Project / Idea** form (you can even type a brand-new category name—a filter button will appear automatically!) or switch to the **New Urdu Poem (Art)** tab.
3. Click **Add & Preview Live** to see it on the site immediately.
4. Click **Download Updated `projects.js`** (or **`art.js`**) and drop the downloaded file into your `data/` folder to make it permanent before deploying!

### Option B — Direct Editing (or Ask Antigravity)
- Set `C:\Users\Robert Albert\.gemini\antigravity\scratch\portfolio-website` as your active workspace in Antigravity and tell me *"Add my new project X to the website"* or *"Move P-12 from Under Process to Completed"*.

---

## 3. Free `$0/Month` Hosting Options

### GitHub Pages (Fastest)
1. Create a public GitHub repository (e.g., `robertalbert-portfolio`).
2. Upload/push the contents of `portfolio-website/` (`index.html`, `styles.css`, `app.js`, `data/`).
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch (`main` / root)** → Save.
4. Your site goes live at `https://<your-username>.github.io/robertalbert-portfolio/` with free HTTPS!

### Cloudflare Pages or Vercel (Drag-and-Drop or Git)
- **Cloudflare Pages:** Go to `dash.cloudflare.com` → **Workers & Pages → Create → Pages → Upload Assets**, drag the `portfolio-website` folder in, and deploy instantaneously on Cloudflare's global CDN (`*.pages.dev` or a custom domain).
- **Vercel:** Connect the GitHub repo at `vercel.com/new` with Framework Preset = **Other** (no build command needed).
