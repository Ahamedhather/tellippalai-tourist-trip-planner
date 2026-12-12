const db = require("./db");

const createUser = (userData, callback) => {
    const sql = `
        INSERT INTO users (full_name, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [
        userData.full_name,
        userData.email,
        userData.password
    ], callback);
};

const getUserByEmail = (email, callback) => {
    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        callback
    );
};

module.exports = {
    createUser,
    getUserByEmail
};