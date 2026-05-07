const db = require("../config/db");

const findUserByUsername = async (username) => {
  const [rows] = await db.query(
    `SELECT id, username, password, name, role, active FROM users WHERE username = ? LIMIT 1`,
    [username]
  );
  return rows;
};

const createUser = async (user) => {
  await db.query(
    `INSERT INTO users (id, username, password, name, role, email, phone, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user.id,
      user.username,
      user.password,
      user.name,
      user.role,
      user.email,
      user.phone,
      user.created_by,
    ]
  );
};

const getAllUsers = async () => {
  const [rows] = await db.query(
    `SELECT id, username, name, email, phone, role, active, created_at
     FROM users
     ORDER BY created_at DESC`
  );
  return rows;
};

const updateUser = async (id, user) => {
  let sql = `
    UPDATE users SET
      username = ?, name = ?, email = ?, phone = ?, role = ?, active = ?
  `;

  const params = [
    user.username,
    user.name,
    user.email,
    user.phone,
    user.role,
    user.active,
  ];

  if (user.password) {
    sql += `, password = ?`;
    params.push(user.password);
  }

  sql += ` WHERE id = ?`;
  params.push(id);

  const [result] = await db.query(sql, params);
  return result;
};

const deleteUser = async (id) => {
  const [result] = await db.query(
    `DELETE FROM users WHERE id = ?`,
    [id]
  );
  return result;
};

module.exports = {
  findUserByUsername,
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
};