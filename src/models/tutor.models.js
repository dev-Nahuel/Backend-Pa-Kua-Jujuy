const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Tutor = sequelize.define('Alumno',{
    parentesto:{type: DataTypes.STRING, allowNull: true}
},
{
    tableName: 'alumno',
    timestamps: true
})
Tutor.belongsTo(Persona, {as: 'responsable'});  

module.exports = Tutor;

