const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require("../models/record.model");

const validTypes = ["income", "expense"];

const create = (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  if (!amount || !type || !category || !date) {
    return res
      .status(400)
      .json({ error: "amount, type, category and date are required" });
  }
  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "amount must be a positive number" });
  }
  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: "type must be income or expense" });
  }

  try {
    const record = createRecord(req.body, req.user.id);
    return res.status(201).json({ message: "Record created", record });
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
};

const getAll = (req, res) => {
  const { type, category, from, to } = req.query;
  const records = getAllRecords({ type, category, from, to });
  return res.json({ total: records.length, records });
};

const getOne = (req, res) => {
  const record = getRecordById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });
  return res.json({ record });
};

const update = (req, res) => {
  const record = getRecordById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });

  const { amount, type } = req.body;

  if (amount !== undefined && (typeof amount !== "number" || amount <= 0)) {
    return res.status(400).json({ error: "amount must be a positive number" });
  }
  if (type && !validTypes.includes(type)) {
    return res.status(400).json({ error: "type must be income or expense" });
  }

  const updated = updateRecord(req.params.id, req.body);
  return res.json({ message: "Record updated", record: updated });
};

const remove = (req, res) => {
  const record = getRecordById(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });

  deleteRecord(req.params.id);
  return res.json({ message: "Record deleted successfully" });
};

module.exports = { create, getAll, getOne, update, remove };
