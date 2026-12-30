const maestroCtrl = require('./../../src/controllers/maestro.controller')

const express = require('express');
const router = express.Router();
//definimos las rutas para la gestion de agente
router.get('/',maestroCtrl.getMaestros);
router.post('/',maestroCtrl.createMaestro);
router.get('/:id',maestroCtrl.getMaestro);
//router.put('/:id', );
router.delete('/:id',maestroCtrl.deleteMaestro);

module.exports = router;