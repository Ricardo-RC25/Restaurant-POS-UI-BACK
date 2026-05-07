const express = require("express");
const router = express.Router();

const {
  createTable,
  updateTable,
  updateTableNumber,
  getTables,
  getTableById,
  deleteTable,
} = require("../controllers/tableController");

router.get("/", getTables);
router.get("/:id", getTableById);
router.post("/", createTable);
router.put("/:id", updateTable);
router.patch("/:id/number", updateTableNumber);
router.delete("/:id", deleteTable);

module.exports = router;