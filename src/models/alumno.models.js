const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");
const Persona = require("./persona.models");
const EstadoAlumno = require("./estadoAlumno.model");
const Tutor = require("./tutor.models");

const Alumno = sequelize.define('Alumno',{
    ...Persona,
    legajo: {type: DataTypes.STRING, allowNull:false},
    esMenor: {type: DataTypes.BOOLEAN}
}, 
{
    tableName: 'alumnos',
    timestamps: true
})
Alumno.belongsTo(EstadoAlumno, { as: 'responsable' });
Alumno.belongsTo(Tutor, { as: 'tutor' });
module.exports = Alumno;

