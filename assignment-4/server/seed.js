// Run once with: node seed.js
// Puts the 8 products into MongoDB (database "noir", collection "products").

const { MongoClient } = require("mongodb");
const config = require("./config");

const client = new MongoClient(config.MONGO_URL);

const products = [
  {
    id: 1,
    name: "Linen Camp Shirt",
    price: 6450,
    category: "tops",
    image: "images/camp-shirt.png",
    description:
      "A relaxed short-sleeve camp shirt in breathable linen, with an open collar and a straight hem. Easy to wear on its own or layered.",
  },
  {
    id: 2,
    name: "Textured Knit Polo",
    price: 6450,
    category: "tops",
    image: "images/knit-polo.png",
    description:
      "A soft knit polo with a subtle texture and a neat collar. Smart enough for the office, relaxed enough for the weekend.",
  },
  {
    id: 3,
    name: "Essential Roll Neck",
    price: 6950,
    category: "tops",
    image: "images/roll-neck.png",
    description:
      "A fine-gauge roll neck that layers under jackets or stands alone. Warm without being bulky.",
  },
  {
    id: 4,
    name: "Pleated Wide Trousers",
    price: 2780,
    oldPrice: 6950,
    category: "bottoms",
    image: "images/wide-trousers.png",
    description:
      "Wide-leg trousers with front pleats and a high waist. A comfortable fit with a clean line.",
  },
  {
    id: 5,
    name: "Cotton Baseball Cap",
    price: 3950,
    category: "accessories",
    image: "images/cotton-cap.png",
    description:
      "A washed cotton cap with a curved brim and an adjustable strap. One size fits most.",
  },
  {
    id: 6,
    name: "Printed Sleeveless Vest",
    price: 2980,
    oldPrice: 7450,
    category: "tops",
    image: "images/printed-vest.png",
    description:
      "A lightweight sleeveless vest with an all-over print. Wear it open over a plain tee.",
  },
  {
    id: 7,
    name: "Herringbone Cropped Pants",
    price: 5780,
    category: "bottoms",
    image: "images/cropped-pants.png",
    description:
      "Cropped pants in a herringbone weave, tailored to sit just above the ankle.",
  },
  {
    id: 8,
    name: "Leather Derby Shoes",
    price: 8950,
    category: "accessories",
    image: "images/derby-shoes.png",
    description:
      "Classic leather derby shoes with a cushioned insole and a durable sole.",
  },
];

async function seed() {
  await client.connect();

  const collection = client.db("noir").collection("products");

  await collection.deleteMany({}); // start clean, so running the seed twice is safe
  const result = await collection.insertMany(products);

  console.log(result.insertedCount + " products inserted");
  await client.close();
}

seed();
