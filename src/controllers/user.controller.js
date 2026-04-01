const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
} = require("../models/user.model");

const create = (req, res) => {
  const { name, email, role } = req.body;

  if (!name || !email || !role) {
    return res.status(400).json({ error: "name, email and role are required" });
  }

  const validRoles = ["viewer", "analyst", "admin"];
  if (!validRoles.includes(role)) {
    return res
      .status(400)
      .json({ error: "role must be viewer, analyst or admin" });
  }

  try {
    const user = createUser(name, email, role);
    return res.status(201).json({ message: "User created", user });
  } catch (err) {
    if (err.message.includes("UNIQUE")) {
      return res.status(409).json({ error: "Email already exists" });
    }
    return res.status(500).json({ error: "Something went wrong" });
  }
};

const getAll = (req, res) => {
  const users = getAllUsers();
  return res.json({ users });
};

const getOne = (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user });
};

const update = (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { role, status, name } = req.body;

  const validRoles = ["viewer", "analyst", "admin"];
  if (role && !validRoles.includes(role)) {
    return res
      .status(400)
      .json({ error: "role must be viewer, analyst or admin" });
  }

  const validStatus = ["active", "inactive"];
  if (status && !validStatus.includes(status)) {
    return res.status(400).json({ error: "status must be active or inactive" });
  }

  const updated = updateUser(req.params.id, { name, role, status });
  return res.json({ message: "User updated", user: updated });
};

module.exports = { create, getAll, getOne, update };
