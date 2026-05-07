const db = require("../config/db");

const createAuditLog = async (log) => {
  const sql = `
    INSERT INTO audit_logs (
      id,
      user_id,
      user_name,
      user_role,
      action,
      module,
      entity_type,
      entity_id,
      details,
      previous_values,
      new_values,
      ip_address
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  await db.query(sql, [
    log.id,
    log.user_id,
    log.user_name,
    log.user_role,
    log.action,
    log.module,
    log.entity_type,
    log.entity_id,
    log.details,
    log.previous_values ? JSON.stringify(log.previous_values) : null,
    log.new_values ? JSON.stringify(log.new_values) : null,
    log.ip_address,
  ]);
};

const getAuditLogs = async () => {
  const [rows] = await db.query(`
    SELECT 
      id,
      user_name,
      module,
      action,
      details,
      timestamp
    FROM audit_logs
    ORDER BY timestamp DESC
  `);

  return rows;
};

module.exports = {
  createAuditLog,
  getAuditLogs,
};