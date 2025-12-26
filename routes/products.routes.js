const express = require("express");
const path = require("path");

const router = express.Router();

// Product listing
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "products.html"));
});

// Product details
router.get("/:id", (req, res) => {
  const { id } = req.params;

  // ID is not used yet (static phase)
  res.sendFile(path.join(__dirname, "..", "views", "product-details.html"));
});

module.exports = router;
