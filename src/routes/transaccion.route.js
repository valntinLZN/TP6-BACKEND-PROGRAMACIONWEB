const transaccionCtrl = require('../controllers/transaccion.controllers');
const express = require('express');
const router = express.Router();

router.post('/', transaccionCtrl.createTransaccion);

router.get('/', transaccionCtrl.getTransacciones);

router.get('/cliente/:email', transaccionCtrl.getTransaccionesByEmail);

router.get('/idiomas/:origen/:destino', transaccionCtrl.getTransaccionesByIdiomas);

module.exports = router;
