const db = require("../db/database");

const authenticate = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res
      .status(401)
      .json({ error: "Token required. Pass user id in Authorization header" });
  }

  const user = db
    .prepare("SELECT * FROM users WHERE id = ? AND status = 'active'")
    .get(token);

  if (!user) {
    return res.status(401).json({ error: "Invalid token or inactive user" });
  }

  req.user = user;
  next();
};

module.exports = authenticate;
