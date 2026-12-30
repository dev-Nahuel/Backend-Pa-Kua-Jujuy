const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");
const Persona = require("./persona.models");

const Maestro = sequelize.define('Maestro',{
   ...Persona,
   graduacion:{type: DataTypes.STRING,allowNull:false},
   foto: {type: DataTypes.STRING, allowNull: false}
},
{
    tableName: 'maestros',
    timestamps: true
});
module.exports = Maestro;
