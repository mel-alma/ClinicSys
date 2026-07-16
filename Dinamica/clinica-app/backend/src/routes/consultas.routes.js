const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/consultas.controller');
const { autenticar, autorizar } = require('../middleware/auth');

router.use(autenticar);

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.post('/', ctrl.crear);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', autorizar('admin', 'recepcionista'), ctrl.eliminar);

module.exports = router;
