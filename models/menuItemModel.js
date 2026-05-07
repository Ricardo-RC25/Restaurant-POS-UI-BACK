const db = require("../config/db");

const create = async (item) => {
  const sql = `
    INSERT INTO menu_items (
      id, name, description, category_id,
      price_provider, price_client,
      stock, min_stock, image, image_type, active, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  await db.query(sql, [
    item.id,
    item.name,
    item.description,
    item.category_id,
    item.price_provider,
    item.price_client,
    item.stock,
    item.min_stock,
    item.image,        
    item.image_type,   
    item.active,
    item.created_by,
  ]);
};

const getAll = async () => {
  const [rows] = await db.query(`
    SELECT 
      m.*,
      c.name as category_name
    FROM menu_items m
    JOIN categories c ON m.category_id = c.id
    ORDER BY m.created_at DESC
  `);

  return rows;
};

const update = async (id, item) => {
  let sql = `
    UPDATE menu_items SET
      name = ?, description = ?, category_id = ?,
      price_provider = ?, price_client = ?,
      stock = ?, min_stock = ?, active = ?
  `;

  const params = [
    item.name,
    item.description,
    item.category_id,
    item.price_provider,
    item.price_client,
    item.stock,
    item.min_stock,
    item.active,
  ];

  // 🔥 si viene imagen nueva
  if (item.image) {
    sql += `, image = ?, image_type = ?`;
    params.push(item.image, item.image_type);
  }

  sql += ` WHERE id = ?`;
  params.push(id);

  const [result] = await db.query(sql, params);
  return result;
};

const deleteItem = async (id) => {
  const [result] = await db.query(
    `DELETE FROM menu_items WHERE id = ?`,
    [id]
  );
  return result;
};

module.exports = {
  create,
  getAll,
  update,
  deleteItem,
};