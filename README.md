# PROONS — Collections

React + Vite, prerendered HTML, GSAP Draggable + InertiaPlugin. Source is prepared locally; production hosting uses Vercel.

## Run

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173/ (or the URL Vite prints).

```sh
npm run build
npm run preview
```

Restart Vite after adding assets if the external drive's filesystem watcher does not notice them.

## Content

Edit `collections` in `src/materials.js`. Three colors each have four poses. `description` and `metadata` belong to the color, so every pose opens the same title and description. Descriptions, edition, and price now follow the supplied product draft, pages 18–20. File paths and display names are independent.

Landing images are the twelve original transparent PNGs in `public/products/models/`. The 24 high-resolution swatch images in `public/products/`, from `01-Snow-White.png` to `24-Crimson.png`, are used in Custom Made’s color selector and served as optimized WebP variants. `._*` files are macOS metadata and are not used. The logo is `public/assets/PROONS-LOGO.png`; its transparent padding is framed in `.brand` CSS without changing the logo's proportions.

## Gallery

Finite board: 48 repeated photos, scattered with balanced coverage, varied sizes, and collision-free spacing. Initial load and gallery resets align the board’s top edge with the viewport while keeping it centered horizontally. Positions are stable and configured in `src/modelLayout.js`. Twelve original pose buttons enter the keyboard tab order; visual repetitions do not. Drag in both directions with momentum; use +/−, mouse wheel, trackpad, or two-finger pinch to zoom. Zoom out uses a cover limit: the board always fills both viewport axes without outer side gutters; some photos remain beyond the viewport and can be reached by dragging. Zoom in fits one model in the viewport. Pan is bounded to the board. The PROONS logo clears search and resets the landing view; Products opens the Products entry page.

Search by color or collection name. Clicking a landing model opens a slideshow preview for that color. Only View product details navigates to the full product page; closing the preview preserves the landing search and gallery position. Media opens the event journal and clients portfolio; About opens the story page; Contacts opens a panel with the official WhatsApp and email links. Reduced motion disables inertia and transitions.

Components: Header, CollectionToolbar, Gallery, Swatch (model photo), DetailPanel. Animation uses CSS transforms via GSAP without React rendering each frame.

## Brand styling

`notes/PROONS Brand Guidelines.pdf` (pages 2–5) defines Barrio Regular for primary headings, Euclid Circular A Light for secondary typography, and the Euclid family for body copy. `src/brand.css` loads supplied fonts from the actual `public/assets/FONT/` directory and defines the official red `#a71e22`, white `#ffffff`, cream `#fff5d5`, and black `#000000`. Barrio appears in the Collections and dialog headings; Euclid is used for navigation and UI. Barriecito is supplied but not used because it is not the specified primary font. Logo artwork remains unchanged.

## Landing page draft

The landing page follows page 4 of `notes/DRAFT WEBSITE - PROONS 2026 (1).pdf`: About / Products, centered original PROONS logo, Media / Contacts, and a contact icon at bottom right. `src/landing.css` contains the layout styles. The homepage header is transparent and overlays the gallery, allowing model photos to extend behind the navigation. Empty header space passes pointer gestures through to the gallery; navigation and search remain interactive. The expanded mobile menu uses a white background for readability. On the homepage, search is an icon at the far right of the header. Clicking it opens a compact search field; Escape, Enter, or a click outside closes it. Filtering stays active until cleared or the logo resets the gallery. The former Collections/color-count toolbar is removed. More ↓ is centered using equal-width grid columns, independently of the left hint and right contact link. On mobile the logo stays centered and navigation collapses into a menu (Escape or a click outside closes it).

Both Contacts and the contact icon open the same panel with WhatsApp `+6285101159427` and email `proonsapron@gmail.com`. Edit these in `src/siteConfig.js`. Instagram `@proons__` is configured there as well and appears in both Contacts and the shared footer. Product pages are now available under `/products/{color-id}`. The 48 scattered model photos, bounded zoom, and shared details per color remain in place.

## About page

Open `http://127.0.0.1:5173/about` or use About in the navigation. Clean-path navigation supports browser Back/Forward and direct reload. Legacy `/...` bookmarks redirect to their corresponding clean path. The landing gallery mounts only on home; returning home recreates its camera while search remains in app state. The About page follows pages 6–11 of the client PDF: Quirky video hero, PROONS ON., brand statement, Meet PROONS / The Idea, four feature images, and Find Us with the Milimeter logo/address. Copy is in `src/aboutContent.js`; styles are in `src/about.css`.

About uses a compressed video and poster in `public/about/hero/`, two story photos in `public/about/story/`, and four detail photos in `public/about/features/`. See `public/about/README.md` for exact names, subjects, and aspect ratios. JPG, JPEG, PNG, WebP, and AVIF are supported; use one file per slot. Vite discovers these files on start/build, so no code changes are needed. Restart the dev server if the external drive does not report new files. Production needs a fresh build after adding photos. While missing or invalid, each slot shows a branded placeholder; no unrelated photo is substituted.

The Contact panel works on About as well. Background scrolling is locked while a panel is open. Reduced motion is respected by the story scroll button.

In the details uses Portability, Versatility, Functionality, and Personal Style. `AboutFeature` reveals each description over its existing photo on hover or keyboard focus; touch users tap to toggle. Escape or leaving the photo/focus closes it. Descriptions do not change the section height; copy lives in `aboutFeatures` in `src/aboutContent.js`.

The About statement uses the supplied `public/assets/SUPERGRAPHIC-PASTA.png`, matching page 7 of the client draft. The current video, photos, and store logo are supplied in `public/about/`. The About video has its original audio and a mute/unmute control beside play/pause; autoplay starts muted.

### About full-screen sections

About now has four screens, corresponding to draft pages 6 (hero), 7 (statement + pasta), 9 (story), and 11 (features). The spreads use the viewport below the shared sticky header. The story section can grow with its copy and keeps at least 48px clear before the features. Scroll snapping gently aligns sections and is enabled only on About; reduced motion disables snapping. Collection/contact actions remain within the fourth screen; copyright is in the shared footer below the page. On very short landscape screens (height <= 520px), sections may grow to keep text readable. Styles live in the four-screen block of `src/about.css`.

## Media page

Open `http://127.0.0.1:5173/media` or choose Media in the navigation. The former About video is now the Media hero, followed by an Event caption and a down-arrow button. Articles/updates follow (client draft page 13), then Portfolio / Our Clients (pages 15–16). This phase has no email subscription form. Content lives in `src/mediaContent.js`, and photo instructions are in `public/media/README.md`. Each event keeps its original three-photo cover as the first carousel slide. Additional numbered photos in `public/media/events/{event-id}/gallery/` are discovered automatically and can be browsed horizontally with arrows, keyboard, touch, or trackpad. No carousel controls appear until additional photos exist. Descriptions are outside the photo grid, and the Portfolio link follows them in normal document flow to prevent overlap at shorter viewport sizes.

`ClientGallery` follows the supplied https://almirakho.com/works reference: three edge-to-edge vertical image columns on desktop, one large column on mobile, overlaid brand names, and independently paced looping movement driven by wheel/vertical drag. It has no automatic horizontal marquee. Once the grid is in view, scrolling inside it moves the covers; scrolling outside it and Back to updates keep the article accessible. One keyboard button per brand is exposed, arrow keys move the wall, and reduced motion disables inertia/parallax. Clicking a brand opens its photo collection in a native modal dialog with Escape/backdrop/close support. Close returns focus to the original brand button. Client details preserve each image's original ratio, stacked without row gaps in two columns on desktop and one on mobile.

Current event and client photos are supplied. Add further event photos under `public/media/events/proons-on-the-table/` and client photos under `public/media/clients/{brand-id}/`. The cover uses `cover.*` or the first numbered image. Numbered portfolio photos are discovered and sorted automatically; there is no fixed photo count. Empty slots use clearly labelled placeholders. Restart dev after adding files if the external drive watcher misses changes, and rebuild before deployment.

## Product pages

Products in the navigation opens `http://127.0.0.1:5173/products`, the entry page for Vol. 1, Vol. 2 (coming soon), and Custom Made. `/products/vol-1` lists the three colors and links to the existing detail pages: `/products/sage-berry`, `/products/truffle`, and `/products/pomegranate`. Color chips switch the detail URL, copy, and photo gallery. A model clicked on the landing page previews its color regardless of pose number, with a separate link to the full product page. The PROONS logo returns home. History API navigation supports Back/Forward and direct refresh.

Pages 18–23 of the client draft supply edition VOL. I, price IDR 450.000, color descriptions, Details, Size Guide, and Aftercare. All three expandable sections are keyboard accessible. The diagram uses the original embedded apron artwork extracted from client draft page 21, stored at `public/products/size-guide/apron-deck.png`; the SVG viewport matches the deck framing, with A/B/C labels layered alongside it. Chest 25, Length 86, and Width 68 are deliberately shown without units, as instructed. No additional sizing, stock, or checkout is inferred. Each product has an Order via WhatsApp link using the approved English message with its selected color.

New product photos belong in `public/products/vol-1/{color-id}/`: use `01.jpg`, `02.jpg`, etc. See `public/products/vol-1/README.md`. Product galleries intentionally use placeholders until those new images are supplied; existing landing model photos remain separate. Color/price/description data is in `src/materials.js`; shared specifications, raw measurements, and care text are in `src/productContent.js`. Chip hex values are editable visual approximations of the color blocks in the deck, not official color specifications. Product layout is in `src/product.css`.

### Landing preview journey

Landing → click model → `ProductPreview` slideshow → View product details → full product page. The preview uses the three model PNGs per color from `public/products/models/`, starting with the clicked landing pose. It deliberately does not use the new product photographs; those remain on the full product page in `public/products/vol-1/`. Arrow buttons, Left/Right keys, thumbnails, and horizontal swipe change photos; there is no autoplay. Desktop shows a right-side modal panel, mobile a full-screen panel. Close / Escape / backdrop restore the clicked model focus without resetting gallery transforms, zoom, or search. The background gallery is disabled while previewing. Going to product details closes the preview without a close-focus action overriding the product heading focus. Styles: `src/productPreview.css`.

### Typography hierarchy verification

The actual visual typography page (page 2) of `notes/PROONS Brand Guidelines.pdf` specifies primary Barrio Regular (400), secondary Euclid Circular A Light (300), and body copy in the Euclid Circular A family. `src/typography.css`, imported after page styles, provides the central hierarchy: display/page headings (including product and preview names) use Barrio; secondary section headings, navigation, feature labels, and overlaid client labels use Euclid Light; body and controls use the Euclid family. The existing logo image is preserved unchanged. All font files are local in `public/assets/FONT/`.

## FAQs page

Open `http://127.0.0.1:5173/faq`, or use FAQs in the shared footer on desktop or mobile. The logo remains centered. The six questions/answers in `src/faqContent.js` cover customization (minimum 6 pcs), logos/branding at extra cost, B2B/team orders, approximately 3 weeks for custom production depending on requirements, shipping across Indonesia, and placing a custom order. Questions 02, 04, and 06 use the client’s revised copy. The page heading, footer link, and browser title all use FAQs; the route remains `/faq`.

The first answer starts open; each native details/summary accordion can be opened independently by mouse, touch, Enter, or Space. Contact us opens the existing official WhatsApp/email/Instagram panel and restores focus when closed. `src/faq.css` controls the responsive layout. Primary FAQ heading uses Barrio Regular, question/subhead text uses Euclid Circular A Light, and answer copy uses Euclid Circular A Regular.

## Shared footer

`src/components/SiteFooter.jsx` is rendered once after each page, styled by `src/footer.css`. It follows the footer content in draft pages 26–27 with the supplied logo/doodle, brand red background with white text, supplied white logo, white-filtered wine doodle, Explore navigation, Information links, official WhatsApp/email, and Instagram `@proons__`. Instagram appears in both the shared footer and the Contact us modal. FAQs is accessible only from this footer; it is absent from the header/mobile menu. The Customer care label has been removed from the FAQ and footer.

Shipping Policy (`/shipping-policy`), Terms & Conditions (`/terms-and-conditions`), and PROONS Partner Benefits (`/partner-benefits`) are full pages linked from the footer’s Information group. Client-supplied copy lives in `src/informationContent.js`; `InformationPage` and `src/information.css` share a two-column desktop layout and a single-column mobile layout. They use Barrio headings, Euclid Circular A Light section headings, and Euclid body copy. Each route supports direct refresh, Back/Forward, page titles, and keyboard heading focus. Selecting the current footer link returns to the top.

The shared footer and page are inert while a modal is open; closing restores the triggering link focus. The original tiny copyright footers were consolidated into this component.

The landing canvas spans the large viewport (`100lvh`) so photos extend beneath Safari’s translucent bottom toolbar. The measured `visualViewport.height` anchors More, contact, and zoom controls above that toolbar. At the top of the homepage the footer is transparent and does not accept pointer input, preventing Safari from compositing a red footer strip beneath browser chrome; scrolling or More restores its normal appearance. The footer stays in document flow and remains keyboard reachable. Resize and pageshow events refresh the height when browser toolbars change. Scroll restoration is manual, and the home scroll resets after the intro releases the body lock so refresh does not reveal the footer. Gallery photos continue behind both the transparent header and the bottom hints, More, and contact controls. Bottom controls are positioned over the canvas; their measured height keeps zoom controls above them, including when text wraps or the viewport changes. More ↓ in the gallery controls scrolls to the footer without using the gallery's zoom gesture. Footer navigation, logo, and Back to top keep all pages reachable. About retains its four spreads, with the story allowed to grow for readable copy, followed by the shared footer.

### WhatsApp orders

`productOrderUrl` in `src/siteConfig.js` creates the product-specific order link to the official WhatsApp number. The approved message is “Hi PROONS! I’d love to get the {color} apron. Is it available?” and is URL-encoded. The selected color updates the link along with the product page. Opening the link prepares a draft in WhatsApp; the website does not send a message automatically.

### Typography and motion

The brand typography page specifies Barrio Regular (400) for primary headings, Euclid Circular A Light (300) for secondary headings, and the Euclid Circular A family for body copy. `src/typography.css` applies this hierarchy across pages, previews, dialogs, FAQ, and the footer; the original logo remains artwork. The regular, light, and primary fonts are preloaded locally.

`src/motion.css` defines navigation crossfades, photo changes, hover/press feedback, accordion indicators, and panel backdrops. Navigation uses a short 280ms fade with a 5px content entrance and a separate steady header snapshot. Browsers without View Transitions use the same restrained content entrance. Rapid navigation can skip the previous animation; reduced motion switches pages immediately. `SmoothDetails` animates native details heights in either direction, including rapid clicks; `useModalMotion` animates panel entry/exit before restoring focus. Media wheel/arrow input accumulates into an eased GSAP target, while direct dragging keeps inertia. Landing zoom buttons and wheel also ease within the existing finite bounds. Programmatic scrolling is smooth; normal page scrolling remains native. Reduced motion removes these transitions and wheel interpolation.

The original `public/assets/cursor/cursor.png` is embedded in `cursor-small.svg` and displayed at 20 × 20 px on desktop by `src/cursor.css`, with hotspot (3, 0) at the scaled arrow tip. Gallery drag and text-entry cursors remain native; touch devices keep their normal behavior.

### Products entry and Custom Made

Design direction: keep the interface minimal. Avoid redundant labels, promotional copy, or repeated calls to action when a card or heading already makes the action clear.

`ProductsIndex` renders the Products entry and Vol. 1 collection listing. The entry has three cards: Vol. 1, Vol. 2 (a non-interactive coming-soon card), and Custom Made. Vol. 2 shares Vol. 1’s background color. The header, footer, and About collection links open the Products entry; landing previews continue directly to the matching product detail. Breadcrumbs connect the entry, collection, and detail pages.

The Vol. 1 listing prefers `public/products/vol-1/{color-id}/cover.jpg` for each color’s card, falling back to its first numbered product photo. `productCover` resolves this listing-only image. The full product-detail gallery continues to use numbered files only, and the homepage uses its original model images.

`/products/custom-made` opens the English consultation form: apron style, color/additional fabrics/finishes, quantity/timing, contact information, and an editable review. Choose up to two numbered color swatches; choose up to one optional additional stripe fabric. Finishes support multiple choices. Help me choose and No branding remain exclusive alternatives for finishing preferences. Options are general preferences for consultation, not confirmed stock. The 6-piece minimum comes from the existing client FAQ. Required choices, one or two colors, whole-number quantity, name, WhatsApp, delivery city, and an optional email are validated before review. Preferred delivery date includes the approximately 3-week production timeline after payment and design confirmation.

`src/customOrder.js` holds the options, validation, summary, and encoded WhatsApp draft. The final link prepares all answers and contact details for the official PROONS number; the visitor sends it in WhatsApp. No message is sent automatically. Form state remains in app memory during navigation and is also stored in this browser tab’s `sessionStorage`, with a 24-hour inactivity expiry. Refresh restores selections, contact details, and the current valid step. The draft is not sent to a backend. Malformed, expired, outdated-choice, and inaccessible-storage cases fall back safely. If a saved delivery date has become invalid, restoration returns to the relevant step. Presentation lives in `src/productsIndex.css` and `src/customMade.css`.

`customColorSwatches` in `src/customOrder.js` maps the 24 high-resolution swatch images to labels #1–#24 by their numbered filename prefixes. The former Truffle, Sage Berry, and Pomegranate preset choices are removed; the 24 numbered swatches remain. Up to two colors can be selected; once two are selected, the other swatches are disabled until one is deselected. Both labels appear in the review and WhatsApp draft. Additional fabric preferences use the Black Stripe and Red Stripe photos in `public/products/fabric preferences/`; one or neither can be selected; Clear selection removes the optional choice. Existing saved drafts keep their first two valid numbered swatches and first additional fabric, and migrate Enamel detail to Enamel pin. The selector notes that screen colors may vary from the actual fabric. Replacing an image at the same path updates its swatch without changing the form.

### Swirl loading screen

`scripts/loading-screen.mjs` inlines the loading markup and `src/loading.css` into the initial HTML. A synchronous head script activates the intro on both desktop and mobile before the first paint. The page immediately shows the brand-red overlay, with white Group 3 strokes drawing via native CSS while the application downloads. `src/assets/loading-mark.svg` contains the same smoothed, tangent-continuous paths derived from `loadingSwirls` and `smoothLoadingStroke`; no original asset is changed. Each swirl remains one continuous stroke, with the same final drawing and no logo replacement. Total drawing time is 3.2 seconds.

`LoadingScreen.jsx` adopts the existing HTML overlay rather than creating a later overlay or restarting its animation. It waits for the drawing and initial viewport assets, then fades it out and unlocks the app. Asset readiness retains a six-second deadline. Reduced motion shows the complete mark immediately. Mobile/touch devices use the same initial-HTML drawing and dismiss it once the drawing and initial assets are ready. Internal navigation never replays it.

### Image delivery

`vite.config.js` uses `scripts/image-optimizer.mjs` and Sharp to generate responsive WebP derivatives at up to 480, 960, and 1600 pixels wide. Originals in `public/` remain untouched, including transparent model PNGs. EXIF orientation and transparency are preserved. `.image-cache/` is ignored by Git and rebuilt automatically by `npm run dev` and `npm run build`; unchanged photos reuse the cache. During development, changing, adding, or removing a photo regenerates the manifest and reloads the page. If the external-drive watcher misses a change, restart the dev server.

`ResponsiveImage` supplies dimensions, `srcset`, per-layout `sizes`, and asynchronous decoding. Above-the-fold hero/product images load eagerly; thumbnails request smaller variants; offscreen photos and portfolio images load lazily. The homepage gallery mounts only on the homepage. Production output includes optimized photo collections instead of full-resolution originals; brand asset originals remain available for the favicon and CSS. Content-hashed derivative URLs prevent stale replaced photos and support long-lived caching.

The size-guide artwork is an SVG `<image>` referencing `imageSource` in `src/imageAssets.js`, so it uses the generated WebP URL in both dev and production while retaining the original deck crop and measurement labels.

### Clean URLs, prerendering, and search metadata

`src/routes.js` defines the 13 public paths. Primary navigation and product links use real anchors; plain clicks use the History API and existing transitions, while modified clicks retain native behavior. Back/Forward, direct refresh, and unknown routes are supported. The initial head script redirects legacy hash links such as `/#/products/truffle` to `/products/truffle`.

`npm run build` now runs `scripts/build-site.mjs`: a normal client build, a cached server-render bundle, and static rendering of each route plus `404.html`. No Node server is required on Vercel. The same React components generate initial HTML and hydrate in the browser. Development also serves rendered HTML; preview serves the generated clean-path pages. `vercel.json` enables clean URLs and trailing-slash normalization; it deliberately has no SPA catch-all rewrite, so missing pages retain HTTP 404.

`src/siteConfig.js` holds the canonical site URL, `https://www.proons-on.com`, matching the live redirect from the apex domain. `src/seo.js` supplies unique page titles/descriptions, canonical links, Open Graph/Twitter cards, `sitemap.xml`, and `robots.txt`. The document language is English. Client navigation updates these same head tags. `scripts/share-image.mjs` generates `/og/proons-logo.jpg`, a 1200×630 JPEG showing only the red PROONS logo centered on white. The logo fits inside the central square so square share thumbnails retain it in full. The old `/og/proons.jpg` URL serves the same new image for existing share metadata; original assets stay untouched.

The custom domain is connected: `proons-on.com` redirects permanently to `www.proons-on.com`. Keep the Vercel redirect, canonical URLs, share URLs, sitemap and robots configuration consistent. Local full-resolution video masters are ignored by Git and omitted from production; the optimized hero MP4s and their posters must be committed.

### Custom delivery dates and draft validation

`deliveryDateToday` in `src/customOrder.js` uses the business timezone, Asia/Jakarta. A preferred date is optional; if entered, it must be a real calendar date and must be today or later. The native date input has a `min` attribute, and the same rule is checked before advancing, restoring a later form step, and opening the WhatsApp draft. The displayed date limit refreshes while the form stays open. No new production lead-time guarantee is implied.

Run `npm test` for routing, metadata, date, and draft-storage unit checks. After `npm run build`, run `node --test tests/build/*.test.mjs` to verify actual prerendered HTML, the preview image, sitemap and robots output.
