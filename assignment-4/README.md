# Assignment 4: A Real Backend (API, Database and Login)

**Reference site:** same reference site as Assignment 2 (Lama Retail, https://pk.lamaretail.com/).

Taha Nadeem, FA24-BCS-109

This assignment continues from my Assignment 3 / lab mid term pages. The `products.json` file is gone: the products now live in MongoDB and the pages get them from a real REST API built with Node.js and Express.

## What was added

- **Backend (`server/`):** Express and MongoDB with these endpoints:
  - `GET /api/products` and `GET /api/products/:id`
  - `POST /api/auth/register` and `POST /api/auth/login` (passwords are hashed with bcrypt, login returns a JWT token)
  - `POST /api/orders` (only for a logged-in user; the server rebuilds the total from the database prices)
- **Status codes used:** 200, 201, 400, 401, 404, 409 and 500.
- **Custom middleware:** a request logger (`middleware/logger.js`) and the login check (`middleware/auth.js`).
- **Frontend (`frontend/`):** the Assignment 3 pages now call the API with `fetch`. New `login.html` and `register.html` pages. The navbar shows Login / Register or "Hi, Name / Logout". The checkout sends the cart to `POST /api/orders` with the token.

## How to run

See `server/README.md`. In short: start MongoDB, then in the `server` folder run `npm install`, `node seed.js`, `node server.js`, and open http://localhost:3000.
