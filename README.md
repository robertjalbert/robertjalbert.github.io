# Robert Albert — Personal Showroom, Lab & Creative Archive

Live at **https://robertjalbert.github.io/**

A fast, zero-dependency personal showroom built to share **15 Completed Builds**, **8 Active Lab Experiments**, **7 R&D Ideas**, **Original Urdu Poetry** (framed Nastaliq gallery + full-screen reading room), **Cinematography**, and **25x Award-Winning Photography**.

---

## Quick Guide: Adding Builds, Photos/GIFs/Videos, or Urdu Poems

### 1. Hidden Author Content Studio (`Ctrl + Shift + A` / `Cmd + Shift + A`)
- Press **`Ctrl + Shift + A`** (Windows/Linux) or **`Cmd + Shift + A`** (Mac) anywhere on the site—or click the tiny **`✦`** mark at the far bottom-right of the footer—to open the **Author Content Studio**.
- Add a new build (including an optional image, looping `.gif`, or `.mp4` preview path) or a new Urdu poem, click **Add & Preview Live**, and click **Download `projects.js`** or **Download `art.js`** to replace the file in `data/` before pushing to GitHub.

### 2. Adding Card Media (`image`, `gif`, or `video`)
Drop any photo, `.gif`, or short `.mp4`/`.webm` loop into `assets/previews/` and attach a `media` block to any entry in `data/projects.js`:

```javascript
media: {
  type: "image", // "image" | "gif" | "video"
  src: "assets/previews/my-project.jpg",
  alt: "Short description of the visual"
}
```
