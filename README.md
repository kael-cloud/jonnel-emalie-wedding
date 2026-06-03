# 💍 Jonnel & Emalie — Wedding Invitation Website

A luxury digital wedding invitation website built with pure HTML, CSS & JavaScript.

---

## 📁 File Structure

```
Wedding-Invitation/
│
├── index.html        ← Main website file
├── style.css         ← All styles & animations
├── script.js         ← All JavaScript functionality
├── README.md         ← This file
│
├── assets/
│   └── invitation.jpg  ← ⬅ ADD YOUR INVITATION IMAGE HERE
│
└── gallery/            ← ⬅ ADD YOUR PHOTOS HERE
```

---

## 🚀 How to Run in VS Code

1. Open the `Wedding-Invitation/` folder in VS Code
2. Install the **Live Server** extension (if not already installed)
3. Right-click `index.html` → **Open with Live Server**
4. The website will open at `http://127.0.0.1:5500`

---

## 🖼️ Adding Your Invitation Image

1. Place your invitation image in the `assets/` folder
2. Name it exactly: `invitation.jpg`
3. The website will automatically display it

---

## 📷 Adding Gallery Photos

**Option A — HTML (Recommended):**
Open `index.html`, find the `gallery-grid` section, and add:
```html
<div class="gallery-item">
  <img src="gallery/your-photo.jpg" alt="Caption" loading="lazy">
</div>
```

**Option B — JavaScript:**
Open `script.js`, find the `galleryImages` array, and add filenames:
```js
const galleryImages = [
  'gallery/photo1.jpg',
  'gallery/photo2.jpg',
];
```

---

## 🌐 Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `jonnel-emalie-wedding`)
2. Upload all files (keep the folder structure)
3. Go to **Settings → Pages**
4. Under **Source**, select `main` branch and `/ (root)`
5. Click **Save** — your site will be live at:
   `https://yourusername.github.io/jonnel-emalie-wedding/`

---

## ✏️ Customization Guide

| What to edit         | Where to find it                |
|----------------------|---------------------------------|
| Names & dates        | `index.html` — search for "Jonnel" |
| Colors               | `style.css` — top `:root` section  |
| Story text           | `index.html` — "Our Story" section |
| RSVP deadline        | `index.html` — RSVP section header |
| Countdown target     | `script.js` — `startCountdown()`  |
| Music playlist       | `script.js` — `tracks` array       |
| Gallery images       | `gallery/` folder + `script.js`    |

---

## 🎵 Music Notes

Songs are played via YouTube embeds. An internet connection is required.
The songs use YouTube's standard embed player — no API key needed.

---

Made with ❤️ for Jonnel & Emalie · June 17, 2026
