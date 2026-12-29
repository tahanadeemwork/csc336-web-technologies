const express = require("express");

const router = express.Router();

router.get("/", function (req, res) {
  res.render("index", { products: [] });
});

router.get("/products/:id", function (req, res) {
  res.render("product", { product: null });
});

module.exports = router;
