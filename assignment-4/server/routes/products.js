// GET /api/products       -> all products
// GET /api/products/:id   -> one product

const express = require("express");
const { getDb } = require("../db");

const router = express.Router();

router.get("/", async function (req, res) {
  try {
    const products = await getDb()
      .collection("products")
      .find({}, { projection: { _id: 0 } }) // leave out MongoDB's own _id field
      .toArray();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Could not read the products" });
  }
});

router.get("/:id", async function (req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "The product id must be a number" });
  }

  try {
    const product = await getDb()
      .collection("products")
      .findOne({ id: id }, { projection: { _id: 0 } });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: "Could not read the product" });
  }
});

module.exports = router;
