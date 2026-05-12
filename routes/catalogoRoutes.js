
const express = require('express');
const router = express.Router();
const Ctrl = require('../controllers/catalogoController');

router.post('/importar', Ctrl.importarCatalogo);
router.get('/productos', Ctrl.listarProductos);
router.get('/reporte', Ctrl.verReporte);
router.get('/stats', Ctrl.verStats);
router.get('/buscar', Ctrl.buscarProductos);

module.exports = router;
