const Maestro = require("../models/maestro.models");
const maestroCtrl = {};

maestroCtrl.getMaestros = async (req, res) => {
  try {
    const sectores = await Maestro.findAll();
    res.status(200).json(sectores);
  } catch (error) {
    res.status(500).json({ status: "0", msg: "Error al obtener los maestros" });
  }
};

maestroCtrl.createMaestro = async (req, res) => {
  try {
    await Maestro.create(req.body);
    res.json({ status: "1", msg: "Maestro guardado" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesado operacion" });
  }
};
maestroCtrl.getMaestro = async (req, res) => {
  try {
    const maestro = await Maestro.findByPk(req.params.id);
    if (!maestro) {
      return res.status(404).json({ status: "0", msg: "Maestro no encontrado." });
    }
    res.json(maestro)
  } catch (error) {
     res.status(500).json({ status: "0", msg: "Error al obtener al mestro." });
  }
};

//Editar un maestro

maestroCtrl.editMaestro = async (req, res) => {
  try {
    await Maestro.update(req.body, {
      where: { id: req.body.id },
    });
    res.json({ status: "1", msg: "Maestro updated" });
  } catch (error) {
    res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
  }
};

// Eliminar un maestro
maestroCtrl.deleteMaestro = async (req, res) => {
    try{
        await Maestro.destroy({
            where: {id: req.params.id},
        })
        res.json({ status: "1", msg: "maestro removed" });
    }catch(error){
        res.status(400).json({ status: "0", msg: "Error procesando la operacion" });
    }
}

module.exports = maestroCtrl;
