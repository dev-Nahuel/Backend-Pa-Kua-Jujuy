const Alumno = require("../models/alumno.models");
const EstadoAlumno = require("../models/estadoAlumno.model");
const alumnoCtrl = {};

alumnoCtrl.getAlumnos = async(req, res) =>{
    try{
        const alumnos = await Alumno.findAll({
            include:[{
                model: EstadoAlumno,
                as: 'responsable'
            }]
        });
        res.status(200).json(alumnos);
    }catch(error){
        res.status(500).json({ message: "Error al obtener los alumnos", error: error.message });
    }
}
alumnoCtrl.createAlumno = async (req, res) =>{
    try{
         const data = req.body;
         if(data.responsable && data.responsable.id){
            data.responsableId = data.responsable.id;
            delete data.responsable;
        }
         await Alumno.create(data);
         res.json({ status: "1", msg: "Alumno guardado." });
    }catch (error) {
       res.status(400).json({ status: "0", msg: "Error procesado operacion",error: error.message }); 
    }
}


module.exports = alumnoCtrl;

