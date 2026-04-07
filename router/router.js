const express = require("express");
const router = express.Router();

const controller = require("../controller/controller.js");
const middleware = require("../middleware/middleware.js");

// Route: POST /cal_api/add
router.post("/add", middleware.validateInput, controller.add);

module.exports = router;