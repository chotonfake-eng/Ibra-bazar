# IBRA BAZAR

A zero-budget, static fashion storefront prototype built with HTML, CSS and vanilla JavaScript.

## Brand and experience
- Luxury Black & Gold visual system
- Responsive desktop and mobile layouts
- Keyboard skip link, accessible modal labels, focus trapping and focus restoration
- Motion, 3D-inspired depth, scroll reveal and reduced-motion support
- Optimized image loading: hero image priority, lazy-loaded collection imagery and asynchronous decoding
- Collections: Clothing, Watches, Footwear and Accessories
- Gender, category, size, colour, search, sort and price filters

## Storefront interactions
- Product quick view with size and colour selectors
- Shopping bag with quantity controls, line removal and automatic subtotal
- Wishlist drawer
- Bag and wishlist saved in the visitor's browser using localStorage
- Demo order review only; no order is submitted and no payment is collected
- Demo Store Manager for adding, editing and removing catalogue items in the current browser

## Important prototype limitations
This repository currently contains a **front-end demo**, not a production ecommerce service.
- Catalogue edits are local to one browser and do not sync to customers or other devices.
- There is no secure admin authentication, server database, inventory service, order fulfilment, email delivery, payment gateway or customer account system.
- Newsletter signup is a visual demo and does not collect or send subscriptions.
- Product names, prices, imagery and availability are sample content. Replace them with accurate, authorized product information before launch.
- Do not enter real customer or payment information into this prototype.

A real store needs a trusted backend, secure authentication, payment-provider integration, privacy and consumer policies, fulfilment arrangements and testing. Payment, legal and business arrangements should be handled with a responsible adult.

## Run locally
Open `index.html` in a modern browser. No build step or paid API is required. Internet access is needed for the remote Google Fonts and Unsplash demo images.

## Automated checks
Every push and pull request to `main` runs a lightweight Node.js validation workflow. It checks the inline JavaScript syntax, duplicate HTML IDs, required storefront assets, accessible dialog hooks and image-loading performance hints. This is a code-quality check, not a full browser or payment-flow test.

## GitHub Pages
A GitHub Actions workflow is included at `.github/workflows/pages.yml`. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source if GitHub has not already enabled it. Pushes to `main` will then deploy the static site. Check the Actions tab and Pages settings to confirm the first deployment; adding the workflow does not itself prove the public site is live.

## Main files
- `index.html` — complete storefront and demo interactions
- `privacy.html` — plain-language demo privacy notice\n- `terms.html` — demo storefront terms and limitations\n- `404.html` — branded not-found page
- `favicon.svg` — brand mark
- `robots.txt` — crawler rules and sitemap location
- `sitemap.xml` — homepage sitemap for search engines
- `.nojekyll` — serve static assets without Jekyll processing
- `.github/workflows/pages.yml` — static GitHub Pages deployment
- `.github/workflows/quality.yml` — automatic code and storefront checks
- `scripts/validate.mjs` — checks JavaScript syntax, duplicate IDs and required assets
