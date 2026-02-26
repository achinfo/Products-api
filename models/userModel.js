// models/userModel.js
const pool = require('../db');

async function getAllUsers() {
    const [rows] = await pool.query('SELECT * FROM users');
    return rows;
}

async function createUser(name, email, password) {
    const [result] = await pool.query(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, password]
    );
    return result.insertId;
}

module.exports = { getAllUsers, createUser };