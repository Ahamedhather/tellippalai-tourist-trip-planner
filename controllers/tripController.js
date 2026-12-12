const tripModel = require("../models/tripModel");

const saveTrip = (req, res) => {
    tripModel.saveTripPlan(req.body, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Trip saved successfully" });
    });
};

module.exports = { saveTrip };