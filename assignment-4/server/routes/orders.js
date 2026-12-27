// POST /api/orders  -> create an order for the logged-in user.
// requireLogin runs first and answers 401 if there is no valid token.

const express = require("express");
const requireLogin = require("../middleware/auth");
const { getDb } = require("../db");

const router = express.Router();

const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(\+92|0)3[0-9]{9}$/;
const addressPattern = /^.{10,}$/;

router.post("/", requireLogin, async function (req, res) {
  const { items, shipping } = req.body;

  // 1. Check what the browser sent
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "The cart is empty" });
  }

  for (const item of items) {
    if (!Number.isInteger(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1) {
      return res.status(400).json({ error: "Every cart item needs a product id and a quantity of at least 1" });
    }
  }

  if (
    !shipping ||
    !namePattern.test(shipping.name || "") ||
    !emailPattern.test(shipping.email || "") ||
    !phonePattern.test(shipping.phone || "") ||
    !addressPattern.test(shipping.address || "")
  ) {
    return res.status(400).json({ error: "The name, email, phone or address is not valid" });
  }

  try {
    // 2. Take the names and prices from the database, never from the browser
    const ids = items.map(function (item) {
      return item.id;
    });

    const products = await getDb()
      .collection("products")
      .find({ id: { $in: ids } })
      .toArray();

    const orderItems = [];
    for (const item of items) {
      const product = products.find(function (p) {
        return p.id === item.id;
      });

      if (!product) {
        return res.status(400).json({ error: "Product " + item.id + " does not exist" });
      }

      orderItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const total = orderItems.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);

    // 3. Save the order, tied to the logged-in user
    const order = {
      userId: req.user.userId,
      items: orderItems,
      total: total,
      shipping: {
        name: shipping.name.trim(),
        email: shipping.email.trim(),
        phone: shipping.phone.trim(),
        address: shipping.address.trim(),
      },
      createdAt: new Date(),
    };

    const result = await getDb().collection("orders").insertOne(order);

    res.status(201).json({ message: "Order placed", orderId: result.insertedId, total: total });
  } catch (error) {
    res.status(500).json({ error: "Could not place the order" });
  }
});

module.exports = router;
