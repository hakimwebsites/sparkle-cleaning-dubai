# Sparkle Cleaning Dubai — Website Demo

A premium, responsive marketing website for **Sparkle Cleaning Dubai**, a **fictional demonstration
business**. It was built by **Hakim Digital** to showcase professional web development and AI
automation, using the Hakim Digital design language as a visual reference.

> **Important:** this is a portfolio demonstration project. The business, email address, and
> WhatsApp number are placeholders until you replace them. The default form is in demo mode: it
> validates in the browser, sends nothing, and stores no customer information.

**Tagline:** A Cleaner Space. A Better Life.

---

## 1. Tech stack

- **React 18** + **Vite 6**, using JavaScript (no TypeScript)
- Hand-written, reusable React components and a hand-written CSS design system
- No UI framework, paid dependency, analytics script, or tracking script
- Self-hosted **Mona Sans** variable font
- Optimized, locally hosted **Pexels** photography
- Netlify-ready configuration in `netlify.toml` and `public/_redirects`

The visual reference uses deep navy, electric blue, cyan, rounded cards, pill buttons, and Mona Sans.
Sparkle uses a lighter cleaning-company interpretation of that language rather than copying any
competitor photography or logos.

## 2. Project structure

```text
sparkle-cleaning-dubai/
├── public/
│   ├── _redirects               # Netlify single-page-app fallback
│   ├── favicon.svg
│   ├── fonts/mona-sans.woff2    # Self-hosted brand font
│   └── images/                  # Local, optimized photography
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed navigation + accessible mobile dialog
│   │   ├── Hero.jsx             # Hero and trust bar
│   │   ├── Services.jsx         # Six service cards
│   │   ├── WhyChooseUs.jsx      # Six value propositions
│   │   ├── HowItWorks.jsx       # Four-step process
│   │   ├── QuoteForm.jsx        # Validation + demo/live submission
│   │   ├── About.jsx
│   │   ├── FAQ.jsx              # Accessible accordion
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx           # Demo disclaimer and placeholders
│   │   ├── WhatsAppFloat.jsx    # Floating WhatsApp button when configured
│   │   ├── Icons.jsx            # Inline SVG icons
│   │   └── Reveal.jsx           # Subtle scroll-in animation helper
│   ├── data/site.js             # Editable services, FAQs, areas, steps, etc.
│   ├── config.js                # ★ Central business/integration settings
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Design tokens and responsive styles
├── .env.example                 # Optional environment-variable examples
├── netlify.toml                 # Build, publish directory, redirects, caching
├── package.json
├── vite.config.js
└── index.html                   # SEO, social metadata, and structured data
```

## 3. Run locally

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (LTS recommended)
- Optional: [VS Code](https://code.visualstudio.com/)

### Steps

```bash
# Open this folder in VS Code, then open Terminal → New Terminal.
cd sparkle-cleaning-dubai
npm install
npm run dev
```

Open the local address printed in the terminal (normally **http://localhost:5173**). The page
hot-reloads when you edit source files.

```bash
npm run build     # Create the production site in dist/
npm run preview   # Serve that production build locally (run npm run build first)
```

### Dependency security note

This project uses **Vite 6.4.6** and **esbuild 0.25.12**. The `allowScripts` field in
`package.json` contains a version-pinned approval for esbuild's standard `postinstall` script so
newer npm versions can review and allow only that dependency. It is not a blanket approval for all
packages. If esbuild is upgraded, review its install script and update the pin before approving it.
Do not use `npm audit fix --force`, `npm install-scripts approve --all`, or `--ignore-scripts` as a
shortcut. Run `npm audit` and `npm run build` after dependency changes.

## 4. Edit the content

- **Services, FAQs, areas, steps, value propositions, and trust items:** edit
  **`src/data/site.js`**.
- **Business name, tagline, location, email placeholder, webhook, WhatsApp number, and demo mode:**
  edit **`src/config.js`**.
- **Colors, spacing, typography, and responsive layout:** edit the variables and rules in
  **`src/index.css`**.
- **Navigation labels:** edit `NAV_LINKS` in `src/data/site.js` and make sure each `#anchor` matches
  an existing section ID.
- **SEO title and description:** edit `index.html`.

Keep the demonstration disclaimer in `Footer.jsx` until the project is being used for a real client.
Do not add invented registrations, awards, certifications, reviews, customer counts, years of
experience, employee counts, or numeric operational claims.

## 5. Configure WhatsApp safely

Open **`src/config.js`** and set:

```javascript
WHATSAPP_NUMBER: "", // Your own international number, digits only; no +, spaces, or brackets
DEMO_MODE: true,
```

For a real WhatsApp button, replace the empty string with **your own** number in international
format. For example, the format is the country code followed by the subscriber number, with no `+`
or spaces. Do not commit a real business number to a public portfolio repository unless you intend
to publish it.

With the default blank number:

- All WhatsApp CTAs and the floating button are hidden.
- No `wa.me` link is rendered.
- The contact section explains that WhatsApp is not configured yet.

The generated business link is:

```text
https://wa.me/<your-international-number>?text=<URL-encoded quotation message>
```

The prefilled message is centralized in `WHATSAPP_MESSAGE` in `src/config.js`. A number-less
`wa.me/?text=...` URL opens a share/contact picker, **not** a business chat, so this project does not
use it for quotation CTAs.

Optional environment overrides are described in `.env.example`. They use `VITE_WHATSAPP_NUMBER`,
`VITE_N8N_WEBHOOK_URL`, and `VITE_DEMO_MODE`. Environment values override the defaults in
`src/config.js`; rebuild after changing them.

## 6. Quotation form and n8n

The form has ten fields: name, phone, email, service, area, property type, preferred date, preferred
time, property size, and message. It includes required-field and format validation, inline errors,
focus on the first invalid field, a loading state, and duplicate-submission protection.

The webhook payload keeps these exact keys:

```json
{
  "source": "sparkle-cleaning-website",
  "name": "Customer Name",
  "phone": "+971500000000",
  "email": "customer@example.com",
  "service": "Deep Cleaning",
  "area": "Dubai Marina",
  "propertyType": "Apartment",
  "preferredDate": "2026-12-30",
  "preferredTime": "Morning (8am – 12pm)",
  "propertySize": "2 bedrooms",
  "message": "Please provide a quotation"
}
```

The phone and email values above are format examples only, not business contact details.

### Demo mode (default and fail-safe)

The form is in demo mode when `DEMO_MODE` is `true` **or** the webhook URL is empty. It:

- Validates the input.
- Shows a clear **“Demo submission complete — nothing was sent”** message.
- Does not call the webhook.
- Does not use `localStorage`, `sessionStorage`, or cookies for customer data.

Test it by completing the form and pressing **Submit demo request**.

### Connect an n8n workflow

1. In n8n, create a workflow with a **Webhook** node set to **POST**.
2. Add the nodes that process the enquiry and a response that returns a **2xx** HTTP status. A
   **Respond to Webhook** node is one way to control that response.
3. Activate/publish the workflow. Use its **Production URL** for the live site; the test URL requires
   the workflow to be listening for a test event.
4. Copy the Production URL into `N8N_WEBHOOK_URL` in `src/config.js`, or set
   `VITE_N8N_WEBHOOK_URL` in your local/Netlify environment.
5. Set `DEMO_MODE: false` (or `VITE_DEMO_MODE=false`). A missing webhook URL always fails safe into
   demo mode.
6. Run `npm run dev`, submit the form, and confirm that n8n received the JSON payload and that a
   successful response produces the success message.

The browser sends `Content-Type: application/json`. That can trigger a CORS **preflight** request.
In the n8n Webhook node options, review **Allowed Origins (CORS)** and allow the exact site origin
(for example, your Netlify origin and your local development origin). Also check the response and
network tab for the required CORS headers. Do not assume that a response node alone fixes a blocked
preflight.

If the n8n instance rejects the browser preflight, use a server-side proxy such as a Netlify Function
instead of weakening browser security. Test both a successful response and an HTTP/network error; the
form must retain the entered values on failure. See the official
[n8n Webhook documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook)
for the available response and origin options.

**Security:** a webhook URL used by frontend JavaScript is visible to visitors. Do not put an API key,
password, token, Basic Auth credential, or other private secret in `src/config.js`, `.env`, or the
webhook URL. For a production system with sensitive credentials, keep the n8n connection on a
server-side proxy and use appropriate authentication, rate limiting, and privacy controls.

## 7. Replace or optimize images

All site photography is in **`public/images/`** and is referenced by paths such as:

```javascript
image: '/images/service-deep-cleaning.jpg'
```

To replace a photo:

1. Use a real, freely licensed image from Unsplash or Pexels; do not use competitor images or logos.
2. Save it as a JPEG in `public/images/` with the same filename, or update the path in the source.
3. Keep it reasonably sized (roughly 1000–1600 px wide and under about 300 KB where practical).
4. Update the relevant `alt` text in `src/data/site.js`, `Hero.jsx`, `About.jsx`, or `Contact.jsx` so
   it describes the new image.
5. Run `npm run build` and check that the image loads locally and in the deployed site.

Images use lazy loading except for the hero, and image components have a local fallback at
`/images/fallback-interior.jpg`. The hero is preloaded for a faster first paint.

Photography source: [Pexels](https://www.pexels.com/) under the
[Pexels license](https://www.pexels.com/license/).

## 8. SEO and social sharing

Edit `index.html` for the title, description, canonical URL, Open Graph tags, Twitter card tags, and
structured data. Social networks require an **absolute** image URL. The canonical and `og:url` values
use the deployed Sparkle domain; update them if your domain changes.

The social image tags currently use the verified absolute Pexels source URL so the preview does not
depend on a hosted asset. For a fully owned social asset, replace both `og:image` and `twitter:image`
with the absolute URL of your deployed `/images/hero-cleaner.jpg` after confirming that it returns
HTTP 200. The local hero is also preloaded by the page, so keep that file in the deployment.

After every deployment, check the home page, the local hero image, and the social preview. The
structured data describes a demonstration **WebSite**, not a verified local business; review it
before presenting a real company as a registered business.

## 9. Push updates to GitHub

Create an empty GitHub repository first. From this project folder:

```bash
git init
git add .
git commit -m "Update Sparkle Cleaning Dubai demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sparkle-cleaning-dubai.git
git push -u origin main
```

If the folder is already a Git repository, skip `git init` and use the existing remote. The
`.gitignore` excludes `.env`, `node_modules`, and `dist`; never commit real environment secrets.

For later updates, edit the files, run `npm run build`, then commit and push the changes.

## 10. Deploy or update on Netlify

### Option A — deploy from GitHub (recommended)

1. Log in to [Netlify](https://www.netlify.com/) and choose **Add new site → Import an existing
   project**.
2. Connect GitHub and select the `sparkle-cleaning-dubai` repository.
3. Netlify reads `netlify.toml`. If it asks, use:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add any non-secret environment variables in Netlify if you use the `.env.example` overrides.
   Vite values are embedded at build time, so redeploy after changing them.
5. Click **Deploy site**. After each Git push, Netlify can rebuild automatically.

### Option B — drag and drop

```bash
npm run build
```

Then drag the `dist` folder onto [Netlify Drop](https://app.netlify.com/drop).

The included configuration handles the SPA fallback and long-cache headers for hashed assets. A
source change is not live until you deploy/redeploy it. After deployment, check the home page, every
image, the quotation form, WhatsApp links (if configured), and the mobile menu.

## 11. Accessibility, performance, and QA checklist

- Semantic landmarks, a skip link, labelled form fields, inline errors, and keyboard-friendly FAQ
  accordion.
- The mobile navigation is a modal dialog: focus enters the dialog, Tab/Shift+Tab stay inside it,
  Escape closes it, closed links are removed from the tab order, and focus returns to the toggle.
- Respects `prefers-reduced-motion`; reveal content has a visible fallback when IntersectionObserver
  is unavailable.
- Key button/text color pairs were checked for contrast. WhatsApp buttons use dark ink on the brand
  green rather than low-contrast white text.
- Test at 320, 360, 390, 768, 1024, and 1440 px widths; check horizontal overflow, broken images,
  console/page errors, anchors, validation, demo submission, and live error handling.
- No customer information should be written to browser storage. Do not expose private credentials or
  API keys in frontend source or environment variables.

## 12. Credits

- Demonstration project by **Hakim Digital** — https://hakim-digital.netlify.app
- Font: Mona Sans, self-hosted for brand consistency.
- Photography: [Pexels](https://www.pexels.com/) under the Pexels license.
