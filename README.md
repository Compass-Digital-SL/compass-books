# Ink & Margin — bookstore & stationery concept

*A world of stories, ideas & possibilities.*

Ink & Margin is a **fictional** bookseller and stationer, built by
[Compass Digital](https://compassdigital.space) as a portfolio demo. It's an
immersive, scroll-driven landing page with a front-end shopping catalogue that
actually works.

## What works

- A catalogue of 40 fictional products: 20 books and 20 stationery, art, school and office items.
- Search by title, author or category, with an Esc key that clears it.
- Filter by shelf (Books, Stationery, Art Supplies, School, Office) and by section, such as Fiction or Children's.
- Sort by featured order, price or name, with a "Show more" button for long lists.
- Product drawer with a large image, description, details, quantity picker and related items.
- Bag drawer where you can change quantities and remove items. It shows a live subtotal, a count in the nav and an empty state, and it's saved in `localStorage`.
- A three-step **demo checkout** (details, then delivery, then review) with form validation.

## What is not real (by design)

- **No backend and no payment gateway.** Checkout is a demonstration. It never asks for card details, places no order, takes no payment and sends nothing anywhere. The form is cleared when the demo ends.
- **All titles, authors and products are fictional.** Book covers are original designs generated in CSS from the product data. There are no ISBNs, publishers or brand partnerships.
- Prices are sample prices in LKR. Labels such as "New", "Bestseller" and "Staff pick" are only illustrative, and nothing is a stock guarantee.

## Files

```
index.html   page structure and dialogs (product, bag, checkout, menu)
style.css    visual system: paper, ink and cloth colours, generated covers, layout
script.js    product data (PRODUCTS, SHELVES, COLLECTIONS), cart, catalogue, motion
assets/img/  optimised WebP photography (see CREDITS.md)
```

### Adding a product

Add an object to `PRODUCTS` in `script.js`:

- **Books** get a `cover` object: `{ c1, c2, c3, pattern, layout }`. Patterns include sun, waves, arch, grid, moon, swatches, skyline and others.
- **Stationery** gets an `img`: a 900×1125 WebP image in `assets/img/`.

## Motion

GSAP 3, ScrollTrigger and Lenis are loaded from jsDelivr. When `prefers-reduced-motion` is set, smooth scrolling, pinning and parallax are all turned off, and the page still works if those CDNs fail to load.

## Typefaces

Gloock, Newsreader, Schibsted Grotesk and Spline Sans Mono, all from Google Fonts under the SIL Open Font License.
