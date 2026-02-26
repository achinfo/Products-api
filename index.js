// index.js
const express = require('express');
const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Connexion DB (juste pour vérifier que ça marche)
const pool = require('./db');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

app.use(express.json()); // Lire JSON dans le body

// 📦 Routes API
app.use('/users', userRoutes);
app.use('/products', productRoutes);

// Route test
app.get('/', async (req, res) => {
    try {
        // Test connexion MySQL
        const [rows] = await pool.query('SELECT 1');
        res.send("✅ API + MySQL fonctionnent !");
    } catch (err) {
        res.status(500).send("❌ Erreur connexion DB");
    }
});

// Lancer serveur
app.listen(3000, () => {
    console.log("🚀 Serveur lancé sur http://localhost:3000");
});