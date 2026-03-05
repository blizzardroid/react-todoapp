const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

// Configurazione pool MySQL usando variabili d'ambiente
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connessione
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Errore di connessione al database:', err);
    } else {
        console.log('Connesso a MySQL tramite pool su porta', process.env.DB_PORT, ', db', process.env.DB_NAME);
        connection.release();
    }
});

module.exports = pool.promise();
