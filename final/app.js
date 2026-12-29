require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const requestLogger = require("./middleware/requestLogger");
const productsRouter = require("./routes/products");
const cartRouter = require("./routes/cart");
const {
  FREE_SHIPPING_THRESHOLD,
  MAX_PRODUCT_QUANTITY,
} = require("./config/shop");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(requestLogger);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    },
  })
);
app.use(flash());
app.use(function (req, res, next) {
  const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
  res.locals.cartCount = cart.reduce(function (total, item) {
    return total + (Number.isSafeInteger(item.qty) && item.qty > 0 ? item.qty : 0);
  }, 0);
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error"),
  };
  res.locals.freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  res.locals.maxProductQuantity = MAX_PRODUCT_QUANTITY;
  next();
});
app.use("/", productsRouter);
app.use("/", cartRouter);

app.use(function (req, res) {
  res.status(404).render("errors/404", { message: "Page not found" });
});

app.use(function (error, req, res, next) {
  console.error(error);
  if (res.headersSent) {
    return next(error);
  }
  res.status(500).render("errors/500");
});

async function start() {
  if (!process.env.SESSION_SECRET) {
    console.error("Session configuration failed: SESSION_SECRET is not set");
    process.exitCode = 1;
    return;
  }

  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const port = process.env.PORT || 3000;
    app.listen(port, function () {
      console.log("NOIR server listening on port " + port);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  }
}

start();
