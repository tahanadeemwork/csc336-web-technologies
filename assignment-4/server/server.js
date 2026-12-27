// The NOIR backend: builds the app, adds the middleware, mounts the routes,
// connects to MongoDB and serves the frontend.

const express = require("express");
const path = require("path");
const logger = require("./middleware/logger");
const { connectDb } = require("./db");
const config = require("./config");

const app = express();

app.use(express.json()); // reads JSON request bodies into req.body
app.use("/api", logger); // custom middleware: logs every API request

app.use("/api/products", require("./routes/products"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));

// Any other /api address does not exist
app.use("/api", function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

// Error handler: a request with broken JSON gets 400 instead of a crash
app.use(function (err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON" });
  }
  res.status(500).json({ error: "Something went wrong on the server" });
});

// Everything else is the website (the frontend folder)
app.use(express.static(path.join(__dirname, "..", "frontend")));

async function start() {
  await connectDb();

  app.listen(config.PORT, function () {
    console.log("Server running at http://localhost:" + config.PORT);
  });
}

start();
