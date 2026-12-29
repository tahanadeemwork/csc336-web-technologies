# NOIR E-commerce Lab Final

**Student:** Taha Nadeem  
**Registration number:** FA24-BCS-109

## Personal numbers

- **N:** 9
- **P:** 12 products
- **Q:** 7 units of one product at most
- **T:** Rs. 900 free-shipping threshold

## Run the project

Work from this `final/` folder. No files from another assignment folder are needed at runtime.

1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your MongoDB connection string and set a private `SESSION_SECRET`.
3. Run `npm install`.
4. Run `npm run seed`.
5. Run `npm start` and open `http://localhost:3000`.

`PORT` is optional and defaults to `3000`. Keep `.env` private; it is ignored by Git.

## Routes

- `GET /` — show products from MongoDB.
- `GET /products/:id` — show one product or a styled 404.
- `GET /cart` — show the session cart and server-calculated totals.
- `POST /cart/add/:id` — add an in-stock product within quantity and stock limits.
- `POST /cart/update/:id` — update quantity or remove the item with quantity zero.
- `POST /cart/remove/:id` — remove one cart item.
- `POST /cart/clear` — empty the cart.
- Unknown URLs — render the styled 404 page.

## Product images

Product cards and product details render each product's `image` path from this project's `public/images/` folder, following the single-image behavior used by Assignment 4. The eight existing product image files were copied into `final/`; the app does not load images from another assignment folder.

The images under `screenshots/reference/` are now captures of this final app (home, product, cart, and 404 pages), not external shop references. Checkout screenshots were removed because checkout is not part of this lab.

## Files changed from the baseline copy

- `.env.example`, `.gitignore`, `README.md`
- `app.js`, `package.json`, `package-lock.json`, `seed.js`
- `config/shop.js`, `models/Product.js`
- `middleware/requestLogger.js`
- `routes/products.js`, `routes/cart.js`
- `public/css/styles.css`
- `public/images/camp-shirt.png`
- `public/images/cotton-cap.png`
- `public/images/cropped-pants.png`
- `public/images/derby-shoes.png`
- `public/images/knit-polo.png`
- `public/images/printed-vest.png`
- `public/images/product-back.png`
- `public/images/product-detail.png`
- `public/images/product-front.png`
- `public/images/product-main.png`
- `public/images/roll-neck.png`
- `public/images/wide-trousers.png`
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`
- `views/errors/404.ejs`, `views/errors/500.ejs`
- `screenshots/reference/listing-page.png`, `screenshots/reference/product-page.png`
- Added `screenshots/reference/cart-page.png`, `screenshots/reference/product-not-found.png`, and `screenshots/reference/page-not-found.png`.
- `screenshots/evidence/task1-home.png`
- `screenshots/evidence/task1-home-more-products.png`
- `screenshots/evidence/task1-product-details.png`
- `screenshots/evidence/task2-mongo-products.png`
- `screenshots/evidence/task3-empty-products.png`
- `screenshots/evidence/task3-product-404.png`
- `screenshots/evidence/task3-unknown-url-404.png`
- `screenshots/evidence/task4-add-cart-success.png`
- `screenshots/evidence/task4-quantity-limit-error.png`
- `screenshots/evidence/task5-empty-cart.png`
- `screenshots/evidence/task5-below-threshold.png`
- `screenshots/evidence/task5-free-at-900.png`
- `screenshots/evidence/task6-cart-updated.png`
- `screenshots/evidence/task6-cart-actions.png`
- `screenshots/evidence/task6-zero-quantity-removal.png`
- `screenshots/evidence/task6-deleted-product-cleanup.png`
- `screenshots/evidence/task6-cart-cleared.png`
- `screenshots/evidence/task6-cart-remove.png`
- `screenshots/evidence/task7-cart-badge-flash.png`
- `screenshots/evidence/task7-cart-count-badge.png`
- `FA24-BCS-109-final.pdf`
- Removed the copied static `index.html` and `product.html`, and obsolete reference screenshots for the cart drawer and checkout.

## AI tools used

Copilot SDK in VS Code.
