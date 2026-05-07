const createTable = async (connection, table) => {
  const [result] = await connection.query(
    `INSERT INTO tables 
    (id, number, capacity, status, current_order_id, waiter_id, occupied_at, active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      table.id,
      table.number,
      table.capacity,
      table.status,
      table.current_order_id,
      table.waiter_id,
      table.occupied_at,
      table.active,
    ]
  );

  return result;
};

const updateTable = async (connection, id, table) => {
  const [result] = await connection.query(
    `UPDATE tables SET
      number = ?,
      capacity = ?,
      status = ?,
      current_order_id = ?,
      waiter_id = ?,
      occupied_at = ?,
      active = ?
     WHERE id = ?`,
    [
      table.number,
      table.capacity,
      table.status,
      table.current_order_id,
      table.waiter_id,
      table.occupied_at,
      table.active,
      id,
    ]
  );

  return result;
};

const updateTableNumber = async (connection, id, number) => {
  const [result] = await connection.query(
    `UPDATE tables
     SET number = ?
     WHERE id = ?`,
    [number, id]
  );

  return result;
};

const getAllTables = async (db) => {
  const [rows] = await db.query(`
    SELECT *
    FROM tables
    WHERE active = TRUE
    ORDER BY number ASC
  `);

  return rows;
};

const getTableById = async (db, id) => {
  const [rows] = await db.query(
    `SELECT * FROM tables WHERE id = ?`,
    [id]
  );

  return rows[0];
};

const deleteTable = async (db, id) => {
  const [result] = await db.query(
    `DELETE FROM tables WHERE id = ?`,
    [id]
  );

  return result;
};

module.exports = {
  createTable,
  updateTable,
  updateTableNumber,
  getAllTables,
  getTableById,
  deleteTable,
};