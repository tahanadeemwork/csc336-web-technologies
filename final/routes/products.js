const express = require("express");
const Product = require("../models/Product");
const { MAX_PRODUCT_QUANTITY } = require("../config/shop");

const router = express.Router();

router.get("/", async function (req, res, next) {
  try {
    const products = await Product.find();
    res.render("index", { products: products });
  } catch (error) {
    next(error);
  }
});

router.get("/products/:id", async function (req, res, next) {
  try {
    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      return res.status(404).render("errors/404", {
        message: "Product not found",
      });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).render("errors/404", {
        message: "Product not found",
      });
    }

    res.render("product", {
      product: product,
      maxProductQuantity: MAX_PRODUCT_QUANTITY,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
