// testDB.js
const pool = require('./db');  // db.js doit être à la racine du projet

async function testDB() {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        console.log('DB OK:', rows);  // doit afficher [{ result: 2 }]
    } catch (err) {
        console.error('Erreur DB :', err.message);
        console.error(err); // pour afficher tous les détails de l'erreur
    }
}

testDB();