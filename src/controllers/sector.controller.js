const Agente = require("../models/agente.model");
const Sector = require("../models/sector.model");
const sectorCtrl = {};

sectorCtrl.getSectores = async (req, res) => {
  try {
    const sectores = await Sector.findAll({
      include:[{
        model: Agente,
        as: 'responsable'
      }]
    });
    res.status(200).json(sectores);
  } catch {
    res.status(500).json({ message: "Error al obtener sectores", error: error.message });
  }
};
sectorCtrl.getSector = async (req, res) => {
  try {
    const sector = await Sector.findByPk(req.params.id,{
      include:[{model: Agente, as: 'responsable'
      }]
    });
    res.status(200).json(sectores);
  } catch {
    res
      .status(500)
      .json({ message: "Error al obtener sectores", error: error.message });
  }
};
sectorCtrl.createSector = async (req, res) => {
  try {
      const data = req.body;
      if(data.responsable && data.responsable.id){
         data.responsableId = data.responsable.id;
      }
    await Sector.create(data);
    res.json({ status: "1", msg: "Sector guardado." });
   // res.status(200).json({ status: "1", msg: "Sector guardado." });
    
  } catch {
    res.status(400).json({ status: "0", msg: "Error al crear Sector" });
  }
};
sectorCtrl.getSector = async (req, res) => {
  try {
    const sector = await Sector.findByPk(req.params.id);
     if (!sector) {
      return res.status(404).json({ status: "0", msg: "Sector no encontrado." });
    }
    res.status(200).json(sector);
  } catch (error) {
        res.status(500).json({status: '0',msg: "error al obtener 1 sector"})  
  }
};

module.exports = sectorCtrl;
