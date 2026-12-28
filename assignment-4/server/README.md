# NOIR server (Assignment 4)

## What it needs

- **Node.js** 18 or newer
- **MongoDB** running on `mongodb://127.0.0.1:27017`
  - database: `noir`
  - collections: `products` (filled by `seed.js`), `users` and `orders` (created automatically)

## How to run

1. Start MongoDB (on Windows the "MongoDB Server" service).
2. In this `server` folder, make a private environment file from the example:
   ```
   Copy-Item .env.example .env
   ```
   Edit `.env` with your own `JWT_SECRET` and, if needed, your MongoDB connection string.
   Do not commit `.env`; it is ignored by Git. `.env.example` contains placeholders only.
3. Install dependencies and start the application from this `server` folder:
   ```
   npm install
   npm run seed
   npm start
   ```
   `npm run seed` replaces the contents of the `products` collection, so run it only when you want to reseed that collection.
4. Open **http://localhost:3000**. The server also serves the website from the `../frontend` folder, so there is nothing else to start.

## Settings

| Variable | Default | Meaning |
|---|---|---|
| `MONGO_URL` | `mongodb://127.0.0.1:27017` | where MongoDB is running (use your Atlas string for a cloud database) |
| `JWT_SECRET` | Required | private secret used to sign the login tokens |
| `PORT` | `3000` | port of the server |

## API

| Request | Login needed | Success | Errors |
|---|---|---|---|
| `GET /api/products` | no | 200 | 500 |
| `GET /api/products/:id` | no | 200 | 400, 404 |
| `POST /api/auth/register` | no | 201 | 400, 409 |
| `POST /api/auth/login` | no | 200 and a token | 400, 401 |
| `POST /api/orders` | yes (`Authorization: Bearer <token>`) | 201 | 400, 401 |

## Files

| File | Purpose |
|---|---|
| `server.js` | builds the app, adds the middleware, mounts the routes, serves the frontend |
| `config.js`, `db.js` | settings and the MongoDB connection |
| `seed.js` | puts the 8 products into the database |
| `middleware/logger.js` | custom middleware: logs every API request |
| `middleware/auth.js` | custom middleware: checks the login token (401 if missing or invalid) |
| `routes/products.js`, `routes/auth.js`, `routes/orders.js` | the API routes |
