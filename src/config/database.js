// src/config/database.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    // Las bases administradas (ej. Neon) exigen SSL; en local queda desactivado
    ssl: process.env.DB_SSL === 'true',
});

// Probamos la conexión al iniciar
pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error adquiriendo cliente', err.stack);
    }
    console.log('Base de Datos PostgreSQL: CONECTADA');
    release();
});

module.exports = pool;