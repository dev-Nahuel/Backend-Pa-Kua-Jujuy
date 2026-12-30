const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const EstadoAlumno = sequelize.define('EstadoAlumno',{
    nombre: {type: DataTypes.STRING,allowNull: false},
    descripcion: {type: DataTypes.STRING,allowNull: false},
},{ 
    tableName:'estadoalumnos',
    timestamps: true   
});  
module.exports = EstadoAlumno;
