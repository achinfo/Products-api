// controllers/productController.js
const Product = require('../models/productModel');
const productSchema = require('../validators/productValidator'); // ← validation

// 🔎 GET tous les produits
async function getProducts(req, res) {
    try {
        const products = await Product.getAllProducts();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// 🔎 GET un produit par ID
async function getProduct(req, res) {
    try {
        const product = await Product.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Produit non trouvé" });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// ➕ POST ajouter produit
async function addProduct(req, res) {
    // ✅ Validation Joi
    const { error } = productSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    try {
        const { name, price } = req.body;

        const id = await Product.createProduct(name, price);

        res.status(201).json({
            message: "Produit créé",
            id
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// ✏️ PUT modifier produit
async function updateProduct(req, res) {
    // ✅ Validation Joi
    const { error } = productSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    try {
        const { name, price } = req.body;

        // Vérifier si le produit existe
        const existingProduct = await Product.getProductById(req.params.id);
        if (!existingProduct) {
            return res.status(404).json({ error: "Produit non trouvé" });
        }

        await Product.updateProduct(req.params.id, name, price);

        res.json({ message: "Produit modifié" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// ❌ DELETE supprimer produit
async function deleteProduct(req, res) {
    try {
        const existingProduct = await Product.getProductById(req.params.id);

        if (!existingProduct) {
            return res.status(404).json({ error: "Produit non trouvé" });
        }

        await Product.deleteProduct(req.params.id);

        res.json({ message: "Produit supprimé" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    getProducts,
    getProduct,
    addProduct,
    updateProduct,
    deleteProduct
};