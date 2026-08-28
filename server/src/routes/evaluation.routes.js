const express = require("express");

const {
  compare,
  getTestCases,
  run,
  results,
  summary,
} = require("../controllers/evaluation.controller");

const router = express.Router();

router.post("/compare", compare);

router.get("/test-cases", getTestCases);

router.post("/run", run);

router.get("/results", results);

router.get("/summary", summary);

module.exports = router;