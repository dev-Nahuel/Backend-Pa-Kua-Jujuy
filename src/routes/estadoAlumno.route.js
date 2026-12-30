const estadoAlumnoCtrl = require('./../../src/controllers/estadoAlumno.controller')

const express = require('express');
const router = express.Router();

//definimos las rutas para la gestion de agente
router.get('/', estadoAlumnoCtrl.getEstadoAlumnos);
router.post('/', estadoAlumnoCtrl.createEstadoAlumno);
//router.get('/:id', agenteCtrl.getAgente);
router.put('/:id',  estadoAlumnoCtrl.editEstadoAlumno);
router.delete('/:id', estadoAlumnoCtrl.deleteEstadoAlumno);

module.exports = router;


