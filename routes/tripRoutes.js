const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");

router.post("/save", tripController.saveTrip);

module.exports = router;