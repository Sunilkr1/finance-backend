const db = require("../db/database");
const { v4: uuidv4 } = require("uuid");

const createRecord = (data, userId) => {
  const id = uuidv4();
  const { amount, type, category, date, notes } = data;
  db.prepare(
    `INSERT INTO financial_records 
    (id, amount, type, category, date, notes, created_by) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(id, amount, type, category, date, notes || null, userId);
  return getRecordById(id);
};

const getAllRecords = (filters = {}) => {
  let query = `SELECT * FROM financial_records WHERE is_deleted = 0`;
  const params = [];

  if (filters.type) {
    query += ` AND type = ?`;
    params.push(filters.type);
  }
  if (filters.category) {
    query += ` AND category = ?`;
    params.push(filters.category);
  }
  if (filters.from) {
    query += ` AND date >= ?`;
    params.push(filters.from);
  }
  if (filters.to) {
    query += ` AND date <= ?`;
    params.push(filters.to);
  }

  query += ` ORDER BY date DESC`;
  return db.prepare(query).all(...params);
};

const getRecordById = (id) => {
  return db
    .prepare(`SELECT * FROM financial_records WHERE id = ? AND is_deleted = 0`)
    .get(id);
};

const updateRecord = (id, data) => {
  const { amount, type, category, date, notes } = data;
  db.prepare(
    `UPDATE financial_records SET
      amount = COALESCE(?, amount),
      type = COALESCE(?, type),
      category = COALESCE(?, category),
      date = COALESCE(?, date),
      notes = COALESCE(?, notes),
      updated_at = datetime('now')
    WHERE id = ? AND is_deleted = 0`,
  ).run(
    amount || null,
    type || null,
    category || null,
    date || null,
    notes || null,
    id,
  );
  return getRecordById(id);
};

const deleteRecord = (id) => {
  db.prepare(`UPDATE financial_records SET is_deleted = 1 WHERE id = ?`).run(
    id,
  );
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};
