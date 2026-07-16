const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth.routes'));
router.use('/pacientes', require('./pacientes.routes'));
router.use('/doctores', require('./doctores.routes'));
router.use('/consultas', require('./consultas.routes'));
router.use('/especialidades', require('./especialidades.routes'));
router.use('/dashboard', require('./dashboard.routes'));

module.exports = router;
