const express = require("express");
const router = express.Router();


const { createAuditLog, getAuditLogs } = require("../controllers/auditLogController");

router.post("/", createAuditLog);

router.get("/", getAuditLogs);

module.exports = router;