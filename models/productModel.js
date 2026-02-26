// models/productModel.js
const pool = require('../db');

async function getAllProducts() {
    const [rows] = await pool.query('SELECT * FROM products');
    return rows;
}

async function getProductById(id) {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
}

async function createProduct(name, price) {
    const [result] = await pool.query(
        'INSERT INTO products (name, price) VALUES (?, ?)',
        [name, price]
    );
    return result.insertId;
}

async function updateProduct(id, name, price) {
    await pool.query(
        'UPDATE products SET name = ?, price = ? WHERE id = ?',
        [name, price, id]
    );
}

async function deleteProduct(id) {
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
}

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};