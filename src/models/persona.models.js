const { DataTypes, STRING, DATEONLY } = require("sequelize");
//const sequelize = require("../../config/database");
//const Alumno = require("./alumno.models");

const Persona = /*sequelize.define('Persona',*/{
    nombre:{type: DataTypes.STRING, allowNull: true},
    apellido:{type: DataTypes.STRING, allowNull: true},
    documento: {type: DataTypes.STRING, allowNull: true},
    edad:{type: DataTypes.INTEGER,allowNull:false},
    sexo: {type: DataTypes.STRING, allowNull: false},
    email: {type: DataTypes.STRING, allowNull: false},
    celular: {type: DataTypes.STRING, allowNull: true},
    direccion:{type: DataTypes.STRING, allowNull:false},
    fechanacimiento:{type:DataTypes.DATE, allowNull: false},
    estado: {type: DataTypes.BOOLEAN, allowNull:true},
    pais: {type: DataTypes.STRING},
    provincia: {type: DataTypes.STRING},
    localidad: {type: DataTypes.STRING}
}//,
//{ 
//    tableName: 'personas',
//    timestamps: true
//});
//Persona.hasOne(Alumno);
module.exports = Persona


