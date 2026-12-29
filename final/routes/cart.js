const express = require("express");
const Product = require("../models/Product");
const {
  FREE_SHIPPING_THRESHOLD,
  MAX_PRODUCT_QUANTITY,
} = require("../config/shop");

const router = express.Router();

router.get("/cart", async function (req, res, next) {
  try {
    const storedCart = Array.isArray(req.session.cart) ? req.session.cart : [];
    const validEntries = storedCart.filter(function (item) {
      return (
        item &&
        /^[0-9a-fA-F]{24}$/.test(item.productId) &&
        Number.isSafeInteger(item.qty) &&
        item.qty > 0
      );
    });
    const products = await Product.find({
      _id: {
        $in: validEntries.map(function (item) {
          return item.productId;
        }),
      },
    });
    const productsById = new Map(
      products.map(function (product) {
        return [product._id.toString(), product];
      })
    );
    const validCart = validEntries.filter(function (item) {
      return productsById.has(item.productId);
    });

    if (validCart.length !== storedCart.length) {
      req.session.cart = validCart;
      req.flash("error", "Unavailable cart items were removed.");
      return res.redirect("/cart");
    }

    req.session.cart = validCart;
    res.locals.cartCount = validCart.reduce(function (total, item) {
      return total + item.qty;
    }, 0);
    const items = validCart.map(function (item) {
      const product = productsById.get(item.productId);
      return {
        product: product,
        qty: item.qty,
        lineTotal: product.price * item.qty,
      };
    });
    const subtotal = items.reduce(function (total, item) {
      return total + item.lineTotal;
    }, 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 200;
    const grandTotal = subtotal + shipping;

    res.render("cart", {
      items: items,
      subtotal: subtotal,
      shipping: shipping,
      grandTotal: grandTotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountToFreeShipping: Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0),
      maxProductQuantity: MAX_PRODUCT_QUANTITY,
    });
  } catch (error) {
    next(error);
  }
});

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
      existingItem && Number.isSafeInteger(existingItem.qty)
        ? existingItem.qty
        : 0;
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

router.post("/cart/update/:id", async function (req, res, next) {
  try {
    if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      req.flash("error", "Product not found in your cart.");
      return res.redirect("/cart");
    }

    const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
    const item = cart.find(function (entry) {
      return entry.productId === req.params.id;
    });
    if (!item) {
      req.flash("error", "Product not found in your cart.");
      return res.redirect("/cart");
    }

    const quantity = Number(req.body.qty);
    if (!Number.isFinite(quantity)) {
      req.flash("error", "Enter a valid whole-number quantity.");
      return res.redirect("/cart");
    }
    if (quantity <= 0) {
      req.session.cart = cart.filter(function (entry) {
        return entry.productId !== req.params.id;
      });
      req.flash("success", "Item removed from your cart.");
      return res.redirect("/cart");
    }
    if (!Number.isSafeInteger(quantity)) {
      req.flash("error", "Enter a valid whole-number quantity.");
      return res.redirect("/cart");
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      req.session.cart = cart.filter(function (entry) {
        return entry.productId !== req.params.id;
      });
      req.flash("error", "Unavailable cart items were removed.");
      return res.redirect("/cart");
    }
    if (product.stock < 1) {
      req.flash("error", product.name + " is out of stock.");
      return res.redirect("/cart");
    }

    const limit = Math.min(MAX_PRODUCT_QUANTITY, Math.floor(product.stock));
    if (quantity > limit) {
      req.flash(
        "error",
        "Maximum quantity for " + product.name + " is " + limit + "."
      );
      return res.redirect("/cart");
    }

    item.qty = quantity;
    req.session.cart = cart;
    req.flash("success", "Cart quantity updated.");
    res.redirect("/cart");
  } catch (error) {
    next(error);
  }
});

router.post("/cart/remove/:id", function (req, res) {
  const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
  const updatedCart = cart.filter(function (item) {
    return item.productId !== req.params.id;
  });
  if (updatedCart.length === cart.length) {
    req.flash("error", "Product not found in your cart.");
  } else {
    req.flash("success", "Item removed from your cart.");
  }
  req.session.cart = updatedCart;
  res.redirect("/cart");
});

router.post("/cart/clear", function (req, res) {
  req.session.cart = [];
  req.flash("success", "Cart cleared.");
  res.redirect("/cart");
});

module.exports = router;
