const express = require("express");
const { generateRecommendations } = require("../controllers/recommendationController");

const router = express.Router();

router.post("/", generateRecommendations);

module.exports = router;
