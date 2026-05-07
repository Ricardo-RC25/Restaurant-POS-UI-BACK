const crypto = require("crypto");

/**
 * CREATE EXTRA
 */
const createExtra = async (connection, extra) => {
  await connection.query(
    `INSERT INTO extras
    (id, name, description, price, application_type, active)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      extra.id,
      extra.name,
      extra.description || '',
      extra.price,
      extra.application_type,
      extra.active,
    ]
  );
};

/**
 * UPDATE EXTRA
 */
const updateExtra = async (connection, id, extra) => {
  await connection.query(
    `UPDATE extras SET
      name = ?,
      description = ?,
      price = ?,
      application_type = ?,
      active = ?
     WHERE id = ?`,
    [
      extra.name,
      extra.description || '',
      extra.price,
      extra.application_type,
      extra.active,
      id,
    ]
  );
};

/**
 * DELETE RELACIONES
 */
const deleteRelations = async (connection, extraId) => {
  await connection.query(
    `DELETE FROM category_extras WHERE extra_id = ?`,
    [extraId]
  );

  await connection.query(
    `DELETE FROM product_extras WHERE extra_id = ?`,
    [extraId]
  );
};

const insertCategoryExtras = async (connection, extraId, categoryIds) => {
  for (const categoryId of categoryIds) {
    await connection.query(
      `INSERT INTO category_extras (id, category_id, extra_id)
       VALUES (?, ?, ?)`,
      [crypto.randomUUID(), categoryId, extraId]
    );
  }
};


const insertProductExtras = async (connection, extraId, productIds) => {
  for (const productId of productIds) {
    await connection.query(
      `INSERT INTO product_extras (id, product_id, extra_id)
       VALUES (?, ?, ?)`,
      [crypto.randomUUID(), productId, extraId]
    );
  }
};

const getAllExtras = async (db) => {
  const [extras] = await db.query(`
    SELECT
      e.id,
      e.name,
      e.description,
      e.price,
      e.application_type,
      e.active,
      e.created_at
    FROM extras e
    ORDER BY e.created_at DESC
  `);

  for (const extra of extras) {
    const [categoryRows] = await db.query(
      `SELECT category_id FROM category_extras WHERE extra_id = ?`,
      [extra.id]
    );
    extra.categories = categoryRows.map(row => row.category_id);

    const [productRows] = await db.query(
      `SELECT product_id FROM product_extras WHERE extra_id = ?`,
      [extra.id]
    );
    extra.products = productRows.map(row => row.product_id);
  }

  return extras;
};

/**
 * DELETE EXTRA
 */
const deleteExtra = async (db, id) => {
  const [result] = await db.query(
    `DELETE FROM extras WHERE id = ?`,
    [id]
  );
  return result;
};

module.exports = {
  createExtra,
  updateExtra,
  deleteRelations,
  insertCategoryExtras,
  insertProductExtras,
  getAllExtras,
  deleteExtra,
};