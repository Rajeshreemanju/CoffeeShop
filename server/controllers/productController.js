
const productModel = require("../models/productModel");

const getProducts = (req, res) => {
    const filters = {
        search: req.query.search || "",
        category: req.query.category || "",
        featured: req.query.featured === "true"
    };

    productModel.getAllProducts(filters, (err, results) => {
        if (err) {
            console.error("Get products error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch products"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
};

const getProductById = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    productModel.getProductById(id, (err, results) => {
        if (err) {
            console.error("Get product error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to fetch product"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: results[0]
        });
    });
};

module.exports = {
    getProducts,
    getProductById
};
