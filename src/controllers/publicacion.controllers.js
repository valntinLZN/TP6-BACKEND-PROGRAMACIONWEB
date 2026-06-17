const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');
const { Op } = require('sequelize');
const publicacionCtrl = {};

publicacionCtrl.createPublicacion = async (req, res) => {
    try {
        const data = req.body;
        if (data.empleado && data.empleado.id) {
            data.empleadoId = data.empleado.id;
        } else if (data.empleado && typeof data.empleado === 'number') {
            data.empleadoId = data.empleado;
        }
        
        await Publicacion.create(data);
        res.json({ status: '1', msg: 'Publicacion guardada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando operacion.' });
    }
};

publicacionCtrl.getPublicaciones = async (req, res) => {
    try {
        const publicaciones = await Publicacion.findAll({
            include: [{
                model: Empleado,
                as: 'empleado'
            }]
        });
        res.json(publicaciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al obtener las publicaciones.' });
    }
};

publicacionCtrl.deletePublicacion = async (req, res) => {
    try {
        await Publicacion.destroy({
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Publicacion eliminada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando la operacion.' });
    }
};

publicacionCtrl.editPublicacion = async (req, res) => {
    try {
        const data = req.body;
        if (data.empleado && data.empleado.id) {
            data.empleadoId = data.empleado.id;
        } else if (data.empleado && typeof data.empleado === 'number') {
            data.empleadoId = data.empleado;
        }
        
        await Publicacion.update(data, {
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Publicacion actualizada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando la operacion.' });
    }
};

publicacionCtrl.buscarPublicaciones = async (req, res) => {
    try {
        const data = req.body;
        if (data.empleado && data.empleado.id) {
            data.empleadoId = data.empleado.id;
        } else if (data.empleado && typeof data.empleado === 'number') {
            data.empleadoId = data.empleado;
        }
        
        await Publicacion.update(data, {
            where: { id: req.params.id }
        });
        res.json({ status: '1', msg: 'Publicacion actualizada.' });
    } catch (error) {
        res.status(400).json({ status: '0', msg: 'Error procesando la operacion.' });
    }
};

publicacionCtrl.buscarPublicaciones = async (req, res) => {
    try {
        const { Titulo, vigente } = req.method === 'POST' ? req.body : req.query;
        const whereClause = {};
        
        if (Titulo) {
            whereClause.Titulo = { [Op.iLike]: `%${Titulo}%` };
        }
        
        if (vigente !== undefined && vigente !== '') {
            whereClause.vigente = vigente === 'true' || vigente === true;
        }

        const publicaciones = await Publicacion.findAll({
            where: whereClause,
            include: [{
                model: Empleado,
                as: 'empleado'
            }]
        });
        res.json(publicaciones);
    } catch (error) {
        res.status(500).json({ status: '0', msg: 'Error al buscar publicaciones.' });
    }
};

module.exports = publicacionCtrl;
