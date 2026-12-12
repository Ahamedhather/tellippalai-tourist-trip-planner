const db = require("./db");

const getAllDestinations = (callback) => {
    db.query(
        "SELECT * FROM destinations WHERE distance_from_tellippalai <= 25",
        callback
    );
};

const getDestinationsByCategory = (category, callback) => {
    db.query(
        "SELECT * FROM destinations WHERE category = ? AND distance_from_tellippalai <= 25",
        [category],
        callback
    );
};

const searchDestinationsByName = (keyword, callback) => {
    db.query(
        "SELECT * FROM destinations WHERE name LIKE ? AND distance_from_tellippalai <= 25",
        [`%${keyword}%`],
        callback
    );
};

const getDestinationById = (id, callback) => {
    db.query(
        "SELECT * FROM destinations WHERE destination_id = ? AND distance_from_tellippalai <= 25",
        [id],
        callback
    );
};

module.exports = {
    getAllDestinations,
    getDestinationsByCategory,
    searchDestinationsByName,
    getDestinationById
};