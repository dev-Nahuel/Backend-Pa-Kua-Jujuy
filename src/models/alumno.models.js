const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");
const Persona = require("./persona.models");
const EstadoAlumno = require("./estadoAlumno.model");

const Alumno = sequelize.define('Alumno',{
    ...Persona,
    legajo: {type: DataTypes.STRING, allowNull:false},
    pais: {type: DataTypes.STRING},
    provincia: {type: DataTypes.STRING},
    ciudad: {type: DataTypes.STRING},
    esMenor: {type: DataTypes.BOOLEAN}
}, 
{
    tableName: 'alumnos',
    timestamps: true
})
Alumno.belongsTo(EstadoAlumno, { as: 'responsable' });
module.exports = Alumno;

