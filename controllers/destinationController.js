const destinationModel = require("../models/destinationModel");

const getDestinations = (req, res) => {
    const category = req.query.category;
    const search = req.query.search;

    if (search) {
        return destinationModel.searchDestinationsByName(search, (err, results) => {
            if (err) return res.status(500).json(err);
            return res.json(results);
        });
    }

    if (category) {
        return destinationModel.getDestinationsByCategory(category, (err, results) => {
            if (err) return res.status(500).json(err);
            return res.json(results);
        });
    }

    destinationModel.getAllDestinations((err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

const getDestinationDetails = (req, res) => {
    const id = req.params.id;

    destinationModel.getDestinationById(id, (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length === 0) {
            return res.status(404).json({ message: "Destination not found" });
        }

        res.json(results[0]);
    });
};

module.exports = {
    getDestinations,
    getDestinationDetails
};