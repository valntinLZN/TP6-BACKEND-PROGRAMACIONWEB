const Transaccion = require('./../../src/models/transaccion.model');
const transaccionCtrl = {};

transaccionCtrl.createTransaccion = async (req, res) => {
    try {
        await Transaccion.create(req.body);
        res.json({ status: '1', msg: 'Transaccion guardada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
    }
};

transaccionCtrl.getTransacciones = async (req, res) => {
    try {
        const transacciones = await Transaccion.findAll();
        res.json(transacciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones.' });
    }
};

transaccionCtrl.getTransaccionesByEmail = async (req, res) => {
    try {
        const transacciones = await Transaccion.findAll({
            where: { emailCliente: req.params.email }
        });
        res.json(transacciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones del cliente.' });
    }
};

transaccionCtrl.getTransaccionesByIdiomas = async (req, res) => {
    try {
        const { origen, destino } = req.params;
        const transacciones = await Transaccion.findAll({
            where: { 
                IdiomaOrigen: origen,
                IdiomaDestino: destino
            }
        });
        res.json(transacciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las transacciones por idiomas.' });
    }
};

module.exports = transaccionCtrl;
