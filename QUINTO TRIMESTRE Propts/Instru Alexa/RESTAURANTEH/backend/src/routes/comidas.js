const router = require('express').Router();
const verificarToken = require('../middleware/verificarToken');
const c = require('../controllers/comidaController');

// publicas
router.get('/', c.listar);

// protegida
router.get('/mias', verificarToken, c.listarMias);

router.get('/:id', c.obtener);

// protegidas
router.post('/', verificarToken, c.crear);
router.put('/:id', verificarToken, c.actualizar);
router.delete('/:id', verificarToken, c.eliminar);

module.exports = router;
