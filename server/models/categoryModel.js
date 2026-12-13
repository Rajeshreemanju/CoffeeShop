
const db = require("../config/db");

const getAllCategories = (callback) => {
    const sql = `
        SELECT *
        FROM categories
        WHERE status = 1
        ORDER BY id DESC
    `;

    db.query(sql, callback);
};

const getCategoryById = (id, callback) => {
    const sql = `
        SELECT *
        FROM categories
        WHERE id = ? AND status = 1
        LIMIT 1
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllCategories,
    getCategoryById
};
