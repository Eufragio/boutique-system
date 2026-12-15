// src/routes/auth.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Mostrar Login
router.get('/login', authController.showLogin);

// Acerca de (público)
router.get('/acerca', authController.showAbout);

// Procesar Login (POST)
router.post('/login', authController.login);

// Cerrar Sesión
router.get('/logout', authController.logout);

module.exports = router;