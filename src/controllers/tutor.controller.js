const Tutor = require("../models/tutor.models");
const tutorCtrl = {};

tutorCtrl.getTutors = async (req, res) => {
 try {
    const tutores = await Tutor.findAll();
    res.json(tutores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "0", msg: "Error al obtener los tutores" });
  }
};
tutorCtrl.createTutor = async (req, res) => {
  try {
    await Tutor.create(req.body);
    res.json({ status: "1", msg: "Tutor guardado." });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesado operacion" });
  }
};
// Obtener un tutor por ID
tutorCtrl.getTutor = async (req, res) => {
  try {
    // Buscamos por la clave primaria (id numérico)
    const tutor = await Tutor.findByPk(req.params.id);
    if (!tutor) {
      return res.status(404).json({ status: "0", msg: "Tutor no encontrado." });
    }
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ status: "0", msg: "Error al obtener el tutor." });
  }
};
//Editar un tutor
tutorCtrl.editTutor = async (req, res) => {
  try {
    await Tutor.update(req.body, {
      where: { id: req.body.id },
    });
    res.json({ status: "1", msg: "Tutor updated" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
  }
};
// Eliminar un tutor
tutorCtrl.deleteTutor = async (req, res) => {
  try {
    // .destroy() elimina el registro que coincida con el ID enviado por parámetro
    await Tutor.destroy({
      where: { id: req.params.id },
    });
    res.json({ status: "1", msg: "Tutor removed" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
  }
};
module.exports = tutorCtrl;

