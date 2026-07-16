const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/doctores.controller');
const { autenticar, autorizar } = require('../middleware/auth');

router.use(autenticar);

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.post('/', autorizar('admin'), ctrl.crear);
router.put('/:id', autorizar('admin'), ctrl.actualizar);
router.delete('/:id', autorizar('admin'), ctrl.eliminar);

module.exports = router;
