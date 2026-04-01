const db = require("../db/database");

const getSummary = () => {
  const totalIncome = db
    .prepare(
      `
    SELECT COALESCE(SUM(amount), 0) as total 
    FROM financial_records 
    WHERE type = 'income' AND is_deleted = 0
  `,
    )
    .get();

  const totalExpense = db
    .prepare(
      `
    SELECT COALESCE(SUM(amount), 0) as total 
    FROM financial_records 
    WHERE type = 'expense' AND is_deleted = 0
  `,
    )
    .get();

  const netBalance = totalIncome.total - totalExpense.total;

  return {
    total_income: totalIncome.total,
    total_expense: totalExpense.total,
    net_balance: netBalance,
  };
};

const getCategoryWise = () => {
  return db
    .prepare(
      `
    SELECT 
      category,
      type,
      COALESCE(SUM(amount), 0) as total,
      COUNT(*) as count
    FROM financial_records
    WHERE is_deleted = 0
    GROUP BY category, type
    ORDER BY total DESC
  `,
    )
    .all();
};

const getMonthlyTrends = () => {
  return db
    .prepare(
      `
    SELECT 
      strftime('%Y-%m', date) as month,
      type,
      COALESCE(SUM(amount), 0) as total,
      COUNT(*) as count
    FROM financial_records
    WHERE is_deleted = 0
    GROUP BY month, type
    ORDER BY month DESC
  `,
    )
    .all();
};

const getRecentActivity = () => {
  return db
    .prepare(
      `
    SELECT 
      r.*,
      u.name as created_by_name
    FROM financial_records r
    LEFT JOIN users u ON r.created_by = u.id
    WHERE r.is_deleted = 0
    ORDER BY r.created_at DESC
    LIMIT 5
  `,
    )
    .all();
};

module.exports = {
  getSummary,
  getCategoryWise,
  getMonthlyTrends,
  getRecentActivity,
};
