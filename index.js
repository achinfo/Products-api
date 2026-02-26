const express = require('express');
const app = express();

app.use(express.json());

// "Base de données" temporaire (tableau en mémoire)
let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 }
];

// 🔎 GET - récupérer tous les produits
app.get('/products', (req, res) => {
    res.json(products);
});

// ➕ POST - ajouter un produit
app.post('/products', (req, res) => {
    const product = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };

    products.push(product);
    res.status(201).json(product);
});

// ✏️ PUT - modifier un produit
app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send("Produit non trouvé");
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.json(product);
});

// ❌ DELETE - supprimer un produit
app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id != req.params.id);
    res.send("Produit supprimé");
});

// Lancer le serveur
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});