const express = require("express");
const Product = require("../models/Product");
const { MAX_PRODUCT_QUANTITY } = require("../config/shop");

const router = express.Router();

function safeReturnTo(value, fallback) {
  if (
    typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !/[\r\n]/.test(value)
  ) {
    return value;
  }
  return fallback;
}

router.post("/cart/add/:id", async function (req, res, next) {
  const returnTo = safeReturnTo(req.body.returnTo, "/");

  try {
    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      req.flash("error", "Product not found.");
      return res.redirect(returnTo);
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect(returnTo);
    }
    if (product.stock < 1) {
      req.flash("error", product.name + " is out of stock.");
      return res.redirect(returnTo);
    }

    const quantity = Number(req.body.qty);
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      req.flash("error", "Enter a valid whole-number quantity.");
      return res.redirect(returnTo);
    }

    const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
    const productId = product._id.toString();
    const existingItem = cart.find(function (item) {
      return item.productId === productId;
    });
    const currentQuantity =
      existingItem && Number.isSafeInteger(existingItem.qty) ? existingItem.qty : 0;
    const limit = Math.min(MAX_PRODUCT_QUANTITY, Math.floor(product.stock));

    if (currentQuantity + quantity > limit) {
      req.flash(
        "error",
        "Maximum quantity for " + product.name + " is " + limit + "."
      );
      return res.redirect(returnTo);
    }

    if (existingItem) {
      existingItem.qty = currentQuantity + quantity;
    } else {
      cart.push({ productId: productId, qty: quantity });
    }
    req.session.cart = cart;

    req.flash("success", product.name + " added to cart");
    res.redirect(returnTo);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
