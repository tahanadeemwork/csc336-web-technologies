// One shared MongoDB connection (database "noir") used by all the routes.

const { MongoClient } = require("mongodb");
const config = require("./config");

const client = new MongoClient(config.MONGO_URL);
let db;

async function connectDb() {
  await client.connect();
  db = client.db("noir");
  console.log("Connected to MongoDB");
}

function getDb() {
  return db;
}

module.exports = { connectDb, getDb };
