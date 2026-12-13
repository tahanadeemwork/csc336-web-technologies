const { MongoClient } = require("mongodb");

const client = new MongoClient(
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017",
);

const products = [
  { id: 1, name: "Linen Camp Shirt", price: 6450, category: "tops" },
  { id: 2, name: "Textured Knit Polo", price: 6450, category: "tops" },
  { id: 3, name: "Essential Roll Neck", price: 6950, category: "tops" },
  { id: 4, name: "Pleated Wide Trousers", price: 2780, category: "bottoms" },
  { id: 5, name: "Cotton Baseball Cap", price: 3950, category: "accessories" },
  { id: 6, name: "Leather Derby Shoes", price: 8950, category: "accessories" },
];

async function seed() {
  await client.connect();

  const collection = client.db("noir").collection("products");

  await collection.deleteMany({});
  const result = await collection.insertMany(products);

  console.log(result.insertedCount + " products inserted");
  await client.close();
}

seed();
