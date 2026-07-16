const express = require('express');
const router = express.Router();
const { login, registrar, perfil } = require('../controllers/auth.controller');
const { autenticar, autorizar } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', autenticar, perfil);
// Solo un admin ya autenticado puede crear nuevos usuarios del sistema
router.post('/registrar', autenticar, autorizar('admin'), registrar);

module.exports = router;
