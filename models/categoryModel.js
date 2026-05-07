const db = require("../config/db");

// CREATE
const createCategory = async (category) => {
  const sql = `
    INSERT INTO categories (
      id, name, description, display_order, active, created_by
    ) VALUES (?, ?, ?, ?, ?, ?)
  `;

  await db.query(sql, [
    category.id,
    category.name,
    category.description,
    category.display_order,
    category.active,
    category.created_by,
  ]);
};

// GET ALL + COUNT PRODUCTOS
const getAllCategories = async () => {
  const [rows] = await db.query(`
    SELECT 
      c.*,
      COUNT(m.id) AS products_count
    FROM categories c
    LEFT JOIN menu_items m ON m.category_id = c.id
    GROUP BY c.id
    ORDER BY c.display_order ASC
  `);

  return rows;
};

// UPDATE
const updateCategory = async (id, category) => {
  const sql = `
    UPDATE categories SET
      name = ?,
      description = ?,
      display_order = ?,
      active = ?
    WHERE id = ?
  `;

  await db.query(sql, [
    category.name,
    category.description,
    category.display_order,
    category.active,
    id,
  ]);
};

// DELETE
const deleteCategory = async (id) => {
  const [result] = await db.query(
    `DELETE FROM categories WHERE id = ?`,
    [id]
  );

  return result;
};

module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};