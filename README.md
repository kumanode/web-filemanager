# Fossify File Manager — Official Web App & Legal Portal

Web landing page, Terms of Use (EULA), and Privacy Policy for **Fossify File Manager** on **Solana Seeker & Android**, redesigned using the **Octo Code** developer-centric design system.

---

## 📂 Project Directory Structure

```
web file manager/
├── assets/
│   ├── css/
│   │   └── style.css            # Octo Code Design System (Inter + JetBrains Mono)
│   ├── js/
│   │   └── main.js              # Interactive UI, Tabs, Accordion, Lightbox Modal
│   └── images/
│       ├── 1.jpg                # 01. Home & File Explorer View
│       ├── 2.jpg                # 02. Batch Operations & Sorting
│       ├── 3.jpg                # 03. Visual Storage Analyzer
│       ├── 4.jpg                # 04. AMOLED Themes & Customization
│       ├── 5.jpg                # 05. Biometric Lock & Hidden Vault
│       ├── 6.jpg                # 06. ZIP Compression & Root Tools
│       └── icon.png             # Official App Launcher Icon
├── index.html                   # Main Landing Page & Module Inspector
├── privacy.html                 # Solana Mobile Publisher Policy Compliant Privacy Policy
├── terms.html                   # Solana Mobile Developer Agreement Compliant Terms (EULA)
├── vercel.json                  # Vercel Deployment Configuration (cleanUrls, caching, security)
├── package.json                 # Project manifest & local dev server scripts
└── octo-code-DESIGN.md          # Design specification reference
```

---

## 🚀 How to Deploy to Vercel

### Option 1: Vercel CLI (Fastest)
1. Open terminal inside this folder:
   ```bash
   cd "web file manager"
   ```
2. Run Vercel deploy:
   ```bash
   npx vercel
   ```
3. To deploy directly to production:
   ```bash
   npx vercel --prod
   ```

### Option 2: GitHub & Vercel Dashboard
1. Push this repository folder to GitHub (`git init`, `git add .`, `git commit -m "feat: initial commit"`, `git push`).
2. Open [Vercel Dashboard](https://vercel.com/new).
3. Select your repository and click **Deploy**. Vercel will automatically recognize the static assets and `vercel.json` settings.

---

## 💻 Local Development

Run the lightweight dev server:
```bash
npm run dev
# or
npx -y serve .
```
Open `http://localhost:3000` (or `http://localhost:8085`) in your browser.

---

## ⚖️ Legal & Compliance References
- **Solana Mobile Publisher Policy**: [https://lgl.solanamobile.com/publisher-policy-web](https://lgl.solanamobile.com/publisher-policy-web)
- **Solana Mobile Developer Agreement**: [https://lgl.solanamobile.com/developer-agreement-web](https://lgl.solanamobile.com/developer-agreement-web)
- **License**: GNU General Public License v3.0 (GPL-3.0)
