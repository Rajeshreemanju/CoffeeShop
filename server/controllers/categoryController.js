
const categoryModel = require("../models/categoryModel");

const getCategories = (req, res) => {
    categoryModel.getAllCategories((err, results) => {
        if (err) {
            console.error("Get categories error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch categories"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
};

const getCategoryById = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid category ID"
        });
    }

    categoryModel.getCategoryById(id, (err, results) => {
        if (err) {
            console.error("Get category error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch category"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            data: results[0]
        });
    });
};

module.exports = {
    getCategories,
    getCategoryById
};
