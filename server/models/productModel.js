
const db = require("../config/db");

const getAllProducts = (filters, callback) => {
    let sql = `
        SELECT
            p.*,
            c.name AS category_name,
            c.slug AS category_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.status = 1
    `;

    const params = [];

    if (filters.search) {
        sql += ` AND (p.name LIKE ? OR p.description LIKE ?)`;
        const searchTerm = `%${filters.search}%`;
        params.push(searchTerm, searchTerm);
    }

    if (filters.category) {
        sql += ` AND c.slug = ?`;
        params.push(filters.category);
    }

    if (filters.featured) {
        sql += ` AND p.is_featured = 1`;
    }

    sql += ` ORDER BY p.id DESC`;

    db.query(sql, params, callback);
};

const getProductById = (id, callback) => {
    const sql = `
        SELECT
            p.*,
            c.name AS category_name,
            c.slug AS category_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.id = ? AND p.status = 1
        LIMIT 1
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllProducts,
    getProductById
};
