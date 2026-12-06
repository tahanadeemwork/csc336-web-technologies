# Assignment 3: Making It Interactive (Cart, Validation, Live Data)

**Reference site:** same reference site as Assignment 2 (Lama Retail, https://pk.lamaretail.com/).

Taha Nadeem, FA24-BCS-109

This assignment continues from my lab mid term files (which were built on Assignment 2), so the category filter, live search, price sort, Premium label and the CSS Grid product page are all kept.

## What was added

- **Add to Cart:** every product (home page grid and product page) can be added to the cart. The cart count in the header updates straight away.
- **Cart page (`cart.html`):** lists the cart, lets the visitor change a quantity or remove an item, and shows a running total. It is drawn by JavaScript using `map`, `filter` and `reduce`.
- **Checkout form:** name, email, phone and address, checked with regular expressions. An invalid field shows a red error and no order is placed.
- **Live data:** the product list is no longer in the HTML. `products.json` is loaded with `fetch`, and the product grid and the product page are built from it. Each product carries its category, so the CSS-only category filter from the mid term still works.

## Files

| File | Purpose |
|---|---|
| `index.html`, `product.html`, `cart.html` | the three pages |
| `script.js` | the cart shared by all pages (add, save, header count, price format) |
| `products.js` | home page: fetch `products.json`, build the grid, Add to Cart clicks |
| `filters.js` | home page: live search and price sort (from the mid term) |
| `product.js` | product page: show the product whose id is in the address |
| `cart.js` | cart page: render, change quantity, remove, total, checkout validation |
| `products.json` | the product data |
| `css/styles.css`, `images/` | styles and placeholder images |

## How the cart is kept

The cart is an array in memory (`let cart` in `script.js`). It is also saved in the browser's `localStorage`, so it is still there when the visitor moves from one page to another.

## How to run

`fetch` does not work when a page is opened straight from the disk, so open the folder in VS Code and use **Open with Live Server** on `index.html`.
