const publicacionCtrl = require('../controllers/publicacion.controllers');
const express = require('express');
const router = express.Router();

router.post('/', publicacionCtrl.createPublicacion);
router.get('/', publicacionCtrl.getPublicaciones);

router.post('/buscar', publicacionCtrl.buscarPublicaciones);
router.get('/buscar', publicacionCtrl.buscarPublicaciones);

router.put('/:id', publicacionCtrl.editPublicacion);
router.delete('/:id', publicacionCtrl.deletePublicacion);

module.exports = router;
