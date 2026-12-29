require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const productsRouter = require("./routes/products");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use("/", productsRouter);

app.use(function (req, res) {
  res.status(404).send("Page not found");
});

async function start() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const port = process.env.PORT || 3000;
    app.listen(port, function () {
      console.log("NOIR server listening on port " + port);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  }
}

start();
