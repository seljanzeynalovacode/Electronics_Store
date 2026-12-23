<div align="center">

# CLICON · Electronics Store

A three-page storefront built with HTML, CSS and vanilla JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=191C1F)
![Storage](https://img.shields.io/badge/Storage-localStorage-1B6392?style=for-the-badge)
![Figma](https://img.shields.io/badge/Figma-191C1F?style=for-the-badge&logo=figma&logoColor=white)

[Getting started](#getting-started) · [Store features](#store-features) · [Project structure](#project-structure) · [Browser storage](#browser-storage)

</div>

## Overview

I built CLICON as a front-end coursework project based on a Figma design supplied for the assignment. The main challenge was keeping the catalog, search results and shopping cart consistent as shoppers move between separate HTML pages.

The store runs entirely in the browser. JavaScript reads product data from `localStorage`, builds the product cards and recalculates totals whenever the cart changes. The project requires no backend, database server or build step.

## Getting started

1. Open the **Electronics_Store** folder in Visual Studio Code.
2. Install the **Live Server** extension if you do not already have it.
3. Right-click [pages/index.html](pages/index.html) and select **Open with Live Server**.

Alternatively, if Python 3 is installed, run this command from the project root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/pages/index.html) in your browser. Keep all three pages on the same host and port so they share the same cart.

## Store features

| Page | What shoppers can do |
| --- | --- |
| [Home](pages/index.html) | Browse promotional banners, read news previews and explore 12 featured products across Flash Sale Today, Best Sellers, Top Rated and New Arrival. |
| [Shop](pages/shop.html) | Search 24 catalog entries by name, see the result count, compare current and previous prices, view star ratings and add items to the cart. |
| [Shopping Cart](pages/card.html) | Increase or decrease quantities, remove products and see line totals, discounts and the order total update immediately. |

**Try it out.** Search for `Samsung` from the homepage, add the same product twice and open the cart. The cart should show one row with a quantity of two. Refresh the page to check that the quantity persists, then remove the item to see the empty cart.

### How the cart works

The cart stores only the product ID and quantity. When the cart opens, JavaScript looks up the product name, image and price in the shop catalog. Adding an existing item increases its quantity. The header badge counts individual units across all three pages.

For a product reduced from **$75** to **$70**, buying two gives the following breakdown.

| Calculation | Amount |
| --- | ---: |
| Subtotal at the original price | $150.00 |
| Product discount | −$10.00 |
| Shipping | Free |
| Fixed demo tax | $61.99 |
| **Total** | **$201.99** |

The store applies the fixed tax once per non-empty cart. An empty cart has a zero balance.

> **Demo scope**  
> Checkout displays the order total without processing a payment or creating an order. The coupon field and button are visual elements only.

## Project structure

```text
Electronics_Store/
├── assets/
│   ├── icons/         Navigation, cart and rating icons
│   ├── images/        Product, banner and news images
│   └── logo/          Author, calendar and comment icons
├── css/
│   └── style.css      Shared styles, Flexbox and Grid layouts
├── javascript/
│   ├── data.js        Product data, storage and shared functions
│   ├── home.js        Featured products grouped by section
│   ├── shop.js        Search, product cards and cart additions
│   └── card.js        Quantity controls, discounts and totals
├── pages/
│   ├── index.html     Homepage
│   ├── shop.html      Product catalog
│   └── card.html      Shopping cart
├── .gitignore
└── README.md
```

## Browser storage

[The shared script](javascript/data.js) loads before each page’s own script. It initializes the product lists on the first visit. The store uses `JSON.stringify()` to save arrays as text and `JSON.parse()` to read them back.

| Key | Contents | Lifetime |
| --- | --- | --- |
| `products` | 12 homepage products and their section names | Saved between visits |
| `shopProducts` | 24 shop entries with prices, images, ratings and review counts | Saved between visits |
| `cart` | Product IDs and quantities | Saved between visits until the items are removed |
| `shopSearch` | Search text submitted from any page | Removed immediately after Shop reads it |

Search ignores capitalization and surrounding spaces. An empty search shows the full catalog. Refreshing Shop also restores the full catalog because the search term is used only once.

## What I practiced

- Translating a Figma layout into HTML and CSS using Flexbox and Grid.
- Generating product cards from arrays with JavaScript loops and conditions.
- Handling form submissions and button clicks to update the page.
- Sharing data across pages with the browser’s Web Storage API.
