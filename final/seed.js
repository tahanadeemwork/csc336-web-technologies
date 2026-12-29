require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");
const { PRODUCT_COUNT } = require("./config/shop");
const P = PRODUCT_COUNT;

const products = [
  {
    name: "Linen Camp Shirt",
    price: 6450,
    category: "tops",
    image: "images/camp-shirt.png",
    description:
      "A relaxed short-sleeve camp shirt in breathable linen, with an open collar and a straight hem. Easy to wear on its own or layered.",
  },
  {
    name: "Textured Knit Polo",
    price: 6450,
    category: "tops",
    image: "images/knit-polo.png",
    description:
      "A soft knit polo with a subtle texture and a neat collar. Smart enough for the office, relaxed enough for the weekend.",
  },
  {
    name: "Essential Roll Neck",
    price: 6950,
    category: "tops",
    image: "images/roll-neck.png",
    description:
      "A fine-gauge roll neck that layers under jackets or stands alone. Warm without being bulky.",
  },
  {
    name: "Pleated Wide Trousers",
    price: 2780,
    oldPrice: 6950,
    category: "bottoms",
    image: "images/wide-trousers.png",
    description:
      "Wide-leg trousers with front pleats and a high waist. A comfortable fit with a clean line.",
  },
  {
    name: "Cotton Baseball Cap",
    price: 3950,
    category: "accessories",
    image: "images/cotton-cap.png",
    description:
      "A washed cotton cap with a curved brim and an adjustable strap. One size fits most.",
  },
  {
    name: "Printed Sleeveless Vest",
    price: 2980,
    oldPrice: 7450,
    category: "tops",
    image: "images/printed-vest.png",
    description:
      "A lightweight sleeveless vest with an all-over print. Wear it open over a plain tee.",
  },
  {
    name: "Herringbone Cropped Pants",
    price: 5780,
    category: "bottoms",
    image: "images/cropped-pants.png",
    description: "Cropped pants in a herringbone weave, tailored to sit just above the ankle.",
  },
  {
    name: "Leather Derby Shoes",
    price: 8950,
    category: "accessories",
    image: "images/derby-shoes.png",
    description: "Classic leather derby shoes with a cushioned insole and a durable sole.",
  },
  {
    name: "Cotton Poplin Shirt",
    price: 5250,
    category: "tops",
    image: "images/camp-shirt.png",
    description: "A crisp cotton poplin shirt with a relaxed fit and a button-front closure.",
  },
  {
    name: "Everyday Knit Sweater",
    price: 7250,
    category: "tops",
    image: "images/knit-polo.png",
    description: "A soft everyday knit with a simple silhouette that works well for layering.",
  },
  {
    name: "Tailored Ankle Trousers",
    price: 6150,
    category: "bottoms",
    image: "images/cropped-pants.png",
    description: "Tailored ankle-length trousers with a neat profile and comfortable waistband.",
  },
  {
    name: "Textured Leather Belt",
    price: 2450,
    category: "accessories",
    image: "images/cotton-cap.png",
    description: "A versatile leather belt with a subtle texture and a polished metal buckle.",
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not set");
  }
  if (products.length !== P) {
    throw new Error("Seed data must contain exactly " + P + " products");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(P + " products inserted");
}

seed()
  .catch(function (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async function () {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
