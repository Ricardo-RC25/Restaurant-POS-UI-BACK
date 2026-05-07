const express = require("express");
const router = express.Router();

const {
  createExtra,
  updateExtra,
  getExtras,
  deleteExtra,
} = require("../controllers/extraController");

router.get("/", getExtras);
router.post("/", createExtra);
router.put("/:id", updateExtra);
router.delete("/:id", deleteExtra);

module.exports = router;