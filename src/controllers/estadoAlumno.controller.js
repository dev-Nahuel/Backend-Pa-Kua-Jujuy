const EstadoAlumno = require("../models/estadoAlumno.model");
const estadoAlumnoCtrl = {};

estadoAlumnoCtrl.getEstadoAlumnos = async (req, res) => {
    try {
    const estadoAlumno = await EstadoAlumno.findAll();
    res.json(estadoAlumno);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "0", msg: "Error al obtener los estadoAlumnos"});
  }
};
//Crear un agente
estadoAlumnoCtrl.createEstadoAlumno = async (req, res) => {
  try {
    await EstadoAlumno.create(req.body);
    res.json({ status: "1", msg: "Estado Alumno guardado." });
  } catch {
    res.status(400).json({ status: "0", msg: "Error procesado operacion" });
  }
};
//Editar un Estado Alumno
estadoAlumnoCtrl.editEstadoAlumno = async (req, res) => {
  try {
    await EstadoAlumno.update(req.body, {
      where: { id: req.body.id },
    });
    res.json({ status: "1", msg: "Estado Alumno updated" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
  }
};
// Eliminar un agente
estadoAlumnoCtrl.deleteEstadoAlumno = async (req, res) => {
  try {
    // .destroy() elimina el registro que coincida con el ID enviado por parámetro
    await EstadoAlumno.destroy({
      where: { id: req.params.id },
    });
    res.json({ status: "1", msg: "Estado Alumno removed" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
  }
};
module.exports = estadoAlumnoCtrl;
