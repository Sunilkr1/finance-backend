const db = require("../db/database");
const { v4: uuidv4 } = require("uuid");

const createUser = (name, email, role) => {
  const id = uuidv4();
  const stmt = db.prepare(
    "INSERT INTO users (id, name, email, role) VALUES (?, ?, ?, ?)",
  );
  stmt.run(id, name, email, role);
  return getUserById(id);
};

const getAllUsers = () => {
  return db.prepare("SELECT * FROM users").all();
};

const getUserById = (id) => {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
};

const updateUser = (id, fields) => {
  const { name, role, status } = fields;
  db.prepare(
    "UPDATE users SET name = COALESCE(?, name), role = COALESCE(?, role), status = COALESCE(?, status) WHERE id = ?",
  ).run(name || null, role || null, status || null, id);
  return getUserById(id);
};

module.exports = { createUser, getAllUsers, getUserById, updateUser };
