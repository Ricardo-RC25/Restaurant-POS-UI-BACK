const auditLogModel = require("../models/auditLogModel");
const crypto = require("crypto");

// ======================
// CREATE
// ======================
const createAuditLog = async (req, res) => {
  try {
    const {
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
    } = req.body;

    if (!user_id || !action || !module || !details) {
      return res.status(400).json({
        message: "Missing required audit fields",
      });
    }

    const log = {
      id: crypto.randomUUID(),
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
      ip_address: req.ip,
    };

    await auditLogModel.createAuditLog(log);

    return res.status(201).json({
      message: "Audit log created",
    });

  } catch (error) {
    console.error("Create audit log error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ======================
// GET (CORRECTO)
// ======================
const getAuditLogs = async (req, res) => {
  try {
    const rows = await auditLogModel.getAuditLogs();

    // 🔥 formateo para frontend
    const formatted = rows.map(log => ({
      id: log.id,
      date: log.timestamp,
      user: log.user_name,
      module: log.module,
      action: log.action,
      description: log.details,
      details: log.details,
    }));

    return res.json(formatted);

  } catch (error) {
    console.error("Get audit logs error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createAuditLog,
  getAuditLogs,
};