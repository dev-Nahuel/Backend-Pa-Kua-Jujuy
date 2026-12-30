const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Agente = sequelize.define('Agente',{
    
    legajo: {type: DataTypes.INTEGER,allowNull: false}, //el allowNull hace para que no se dejen campos vacio o no se permitan nulos
    apellido:{type: DataTypes.STRING,allowNull: false},
    nombre: {type: DataTypes.STRING, allowNull: false},
    nro_documento: {type: DataTypes.STRING, allowNull: false},
    estado:{type: DataTypes.BOOLEAN, allowNull: false}
   },
   {
    tableName:'agentes',
    timestamps: true
   } 
);
module.exports = Agente;


