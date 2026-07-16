const express = require('express');
const router = express.Router();
const { estadisticas } = require('../controllers/dashboard.controller');
const { autenticar } = require('../middleware/auth');

router.get('/estadisticas', autenticar, estadisticas);

module.exports = router;
