const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());

const client = new MongoClient(
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017",
);

app.get("/api/products", async function (req, res) {
  try {
    const products = await client
      .db("noir")
      .collection("products")
      .find({}, { projection: { _id: 0 } })
      .toArray();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Could not read the products" });
  }
});

async function start() {
  await client.connect();
  console.log("Connected to MongoDB");

  app.listen(3000, function () {
    console.log("Server running at http://localhost:3000");
  });
}

start();
