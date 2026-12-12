const db = require("./db");

const saveTripPlan = (tripData, callback) => {
    const sql = `
        INSERT INTO trip_plans
        (trip_name, selected_places, total_distance, total_time, total_budget, per_person_cost)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        tripData.trip_name,
        tripData.selected_places,
        tripData.total_distance,
        tripData.total_time,
        tripData.total_budget,
        tripData.per_person_cost
    ], callback);
};

module.exports = { saveTripPlan };