// Custom middleware 2: only lets a logged-in user through.
// The browser sends the token in the header   Authorization: Bearer <token>

const jwt = require("jsonwebtoken");
const config = require("../config");

function requireLogin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Please log in first" });
  }

  try {
    req.user = jwt.verify(token, config.JWT_SECRET); // { userId, name }
    next();
  } catch (error) {
    res.status(401).json({ error: "Your login is invalid or has expired" });
  }
}

module.exports = requireLogin;
