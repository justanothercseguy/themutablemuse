<div align="center">

# The Mutable Muse

*A story by design*

A storybook-style boutique for calendars, vision boards, bookmarks and custom art, designed and built by Adhya Jain.

### [Visit the live shop](https://themutablemuse.vercel.app)

[Browse the catalogue](https://themutablemuse.vercel.app/shop) · [Request custom art](https://themutablemuse.vercel.app/contact) · [Instagram](https://instagram.com/themutablemusee)

<a href="https://themutablemuse.vercel.app/shop/2027-whimsy-calendar"><img src="public/images/calendars/2027-whimsy-january.jpg" alt="January page of the 2027 Whimsy Collage Calendar" width="48%"></a>
<a href="https://themutablemuse.vercel.app/shop/dream-big-vision-board"><img src="public/images/vision-boards/matcha-berry-vision-board.jpg" alt="Matcha and Berry Dream Vision Board" width="48%"></a>

</div>

## About

The Mutable Muse is my small art and stationery studio, and this is its online shop, live at [themutablemuse.vercel.app](https://themutablemuse.vercel.app). Most pieces come as a digital file or a printed edition, and customers can also ask for custom work.

Orders are personal, so there is no online payment. Customers fill a bag, copy a ready-written order summary, and send it to the studio on Instagram.

## Features

**Shopping**
- Catalogue with category filters and search suggestions
- Product pages with an image gallery, zoom, reviews and a choice of digital or printed edition
- One bag for digital and printed items, with a free-shipping progress bar and gift wrap notes
- Wishlist and bag that are still there after a refresh, saved in the browser
- Contact form that turns a custom art request into an email ready to copy

**Design and motion**
- Candy stripes, bronze foil details and calligraphy lettering
- Opening curtain, striped page transitions and a sparkle cursor
- Items that fly into the bag when added
- Scroll animations and a hero that tilts with the mouse
- Responsive layouts, and support for reduced-motion settings

## Built with

| Area | Tools |
| :--- | :--- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | GSAP ScrollTrigger, Framer Motion |
| Icons | Lucide |
| Hosting | Vercel |

## Project structure

```text
src/
├── app/              Pages, API routes, sitemap and global styles
├── components/
│   ├── chrome/       Navbar, footer, bag drawer, cursor and transitions
│   ├── home/         Home page sections
│   ├── providers/    Bag and wishlist state
│   └── shop/         Catalogue, product cards and product pages
├── lib/              Product catalogue and helper functions
└── types/            Shared TypeScript types
public/images/        Product artwork and photos
```

## API

These read-only routes return JSON from the catalogue.

| Route | Returns |
| :--- | :--- |
| `GET /api/products` | All products. Accepts `category`, `type`, `theme`, `q`, `minPrice`, `maxPrice` and `sort` |
| `GET /api/products/[slug]` | One product with its reviews and related products |
| `GET /api/search?q=` | Up to six search suggestions |

## Artwork and licence

The illustrations, layouts and designs belong to The Mutable Muse (Adhya Jain) and are for personal, non-commercial use only. Please don't resell, redistribute or reproduce them.
