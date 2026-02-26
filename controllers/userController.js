// controllers/userController.js
const User = require('../models/userModel');

async function getUsers(req, res) {
    try {
        const users = await User.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function addUser(req, res) {
    try {
        const { name, email, password } = req.body;
        const id = await User.createUser(name, email, password);
        res.status(201).json({ message: 'User created', id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = { getUsers, addUser };