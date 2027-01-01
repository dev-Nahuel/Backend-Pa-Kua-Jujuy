const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");
const Persona = require("./persona.models");

const Tutor = sequelize.define('Tutor',{
    ...Persona,
    parentesco:{type: DataTypes.STRING, allowNull: true}
},
{
    tableName: 'tutor',
    timestamps: true
})
module.exports = Tutor;

