const express = require("express");

const { compare } = require("../controllers/evaluation.controller");

const router = express.Router();

router.post("/compare", compare);

module.exports = router;
