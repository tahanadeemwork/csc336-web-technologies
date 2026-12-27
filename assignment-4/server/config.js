// Settings used by the server. Each one can be changed with an environment variable.

module.exports = {
  MONGO_URL: process.env.MONGO_URL || "mongodb://127.0.0.1:27017",
  JWT_SECRET: process.env.JWT_SECRET || "noir-secret-for-coursework",
  PORT: process.env.PORT || 3000,
};
