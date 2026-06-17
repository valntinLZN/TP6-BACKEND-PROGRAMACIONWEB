const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const Empleado = require('./empleado.model');

const Publicacion = sequelize.define('Publicacion', {
    Titulo: { type: DataTypes.STRING, allowNull: false },
    Contenido: { type: DataTypes.TEXT, allowNull: false },
    ImagenAsociada: { type: DataTypes.TEXT, allowNull: true },
    fechaPublicacion: { type: DataTypes.STRING, allowNull: false },
    vigente: { type: DataTypes.BOOLEAN, allowNull: false }
}, {
    tableName: 'publicaciones',
    timestamps: true,
});

Publicacion.belongsTo(Empleado, { foreignKey: 'empleadoId', as: 'empleado' });

module.exports = Publicacion;
