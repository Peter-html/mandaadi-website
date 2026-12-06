# MANDAADI Marine Marketplace

An interactive, mobile-first client prototype for connecting buyers and sellers of new, used and refurbished marine equipment in South India. This is a static frontend, not a live marketplace.

## Run locally

Install Node.js 18 or newer, then open a terminal in this directory:

```sh
npm install
npm run dev
```

Open **http://localhost:5173**. No external npm dependencies or API credentials are needed. The development server listens on all network interfaces; on a phone connected to the same Wi-Fi, open `http://YOUR_COMPUTER_LAN_IP:5173` (allow the port through the firewall if necessary). `npm run dev -- --port 3000` changes the port.

## Production build

```sh
npm test
npm run build
npm run preview
```

`dist/` contains the static site. `npm run preview` serves the built version at port 5173; stop the dev server first.

## GitHub Pages deployment

1. Create a GitHub repository named `mandaadi` (or another name).
2. Push this directory, including `.github/workflows/deploy.yml`, to its `main` branch. Do not upload only the zip file. Ensure hidden files are included.
3. In the GitHub repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Run the **Deploy MANDAADI to GitHub Pages** workflow from the Actions tab if it did not start automatically. The deployed URL will be shown in the workflow's environment. On a normal project site the URL is `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

All assets and module paths are relative and routes use URL hashes, so the site works under repository subpaths without a server-side rewrite. To use Vercel, use Framework Preset Other, build command `npm run build`, and output directory `dist`.

## Client demonstration

- Open homepage. The first-session video plays, then the exact original logo is shown. Skip is available; replay from Profile.
- Search **Yamaha 15 HP**; open the ₹45,000 listing; save it and make an offer of ₹40,000. The demo seller counters at ₹42,500. Accept or send a message.
- Open Sell, add your own image, enter part details, publish, and view it immediately. Edit, delete or mark sold from My advertisements.
- Open Wanted parts and post a requirement; respond to a sample request.
- Change language to Tamil, choose a harbour, filter by condition, price and radius.
- Profile → Sign in: use a fictional name and any 10-digit dummy mobile number. Demo OTP is **123456**; no SMS is sent.
- Profile → My boat / engine: save Yamaha / 15FMH / 15 HP and see possible matches. Compatibility is not guaranteed.

## Implemented

- Responsive mobile and desktop layouts, category navigation, 36 seeded listings in nine categories, six sample sellers, nine harbour options.
- Search by keyword, brand, model, horsepower, condition, price; approximate straight-line harbour radius filter; sorting; basic Tamil search aliases.
- Listings with photos (up to four compressed photos), optional small video (max 1 MB), description, condition, price, model, horsepower, age and maintenance history. Create, edit, delete, mark sold/relist.
- Favourites, saved searches, local matching notifications, wanted requests, seller/dealer profiles, simulated offers, counteroffers and chat, simulated call/WhatsApp requests, demo report and share links.
- Demo login, Tamil/English primary interface labels, voice search if the browser supports SpeechRecognition, photo-assisted category search demo, saved engine and tentative part matching.
- Original logo, supplied frame-based MP4 draft, final original-logo overlay, skip/replay, reduced-motion support, and static asset manifest.

## Limitations and implementation decisions

- Uses plain ES modules, HTML and CSS rather than React/Vite because the npm registry was unavailable during creation. The requested `npm run dev` and `npm run build` scripts work without external dependencies. The architecture is intentionally simple and can later be migrated to React.
- Everything is client-side; localStorage stores demo data in one browser only. There is no cross-device synchronization, secure authentication, real seller contact, live chat, external notification delivery, payment, real verification or AI image recognition. Do not enter private information. User-created listing links only work in the browser where the listing was created. Sample listing links work across devices.
- Sample products use locally generated category illustrations, not actual manufacturer photographs. Sample sellers, prices and verification are fictitious. Replace with authorized photographs and real data before launch.
- Main interface is bilingual, but some demo messages, sample titles/descriptions, brand names, harbour names and secondary labels remain English. Tamil voice recognition depends on the browser and permissions; typed search remains available.
- The supplied animation is a 7.53-second, 640×640, 30 FPS blended storyboard preview, not a native 3D-rendered animation. The final frame uses the actual uploaded logo; it is not redrawn. The draft contains generated visual transitions and should be upgraded for a production launch.
- Browser installation depends on the device and browser; the manifest is provided but offline service worker caching is not implemented. Harbour radius is approximate straight-line distance, not road distance or live GPS.
- Photo/video storage is subject to browser quota. Browser tests could not run because Chromium was blocked by the environment's administrator URL policy. Unit tests, JS syntax checks, npm build and HTTP asset smoke tests were performed.

## Source layout

```text
index.html
src/app.js        UI, hash routing, local demo actions
src/data.js       sample listings and search logic
src/icons.js      local inline icons
src/style.css     mobile-first design system
public/assets/    original logo, hero video, illustrations
scripts/          dependency-free dev server and static build
tests/            Node test suite
.github/workflows/deploy.yml
```
