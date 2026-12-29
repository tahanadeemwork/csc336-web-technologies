require("dotenv").config();

const express = require("express");
const path = require("path");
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

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("NOIR server listening on port " + port);
});
