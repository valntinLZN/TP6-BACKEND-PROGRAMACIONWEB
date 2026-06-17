const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Transaccion = sequelize.define('Transaccion', {
    IdiomaOrigen: { type: DataTypes.STRING, allowNull: false },
    TextoOrigen: { type: DataTypes.STRING, allowNull: false },
    IdiomaDestino: { type: DataTypes.STRING, allowNull: false },
    TextoDestino: { type: DataTypes.STRING, allowNull: false },
    emailCliente: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'transacciones',
    timestamps: true,
});

module.exports = Transaccion;
