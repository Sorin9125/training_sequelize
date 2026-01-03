const { DataTypes } = require('sequelize');
const db = require("../config/db");

const datorieModel = db.define("datorie", 
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    suma: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    motiv: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    },
    {
        freezeTableName: true,
    }
);
module.exports = datorieModel;