const empleadoCtrl = require('../controllers/empleado.controllers');
const express = require('express');
const router = express.Router();

router.post('/', empleadoCtrl.createEmpleado);
router.get('/', empleadoCtrl.getEmpleados);
router.get('/:id', empleadoCtrl.getEmpleado);

module.exports = router;
