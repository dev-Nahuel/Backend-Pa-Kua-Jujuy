const alumnoCtrl = require('./../../src/controllers/alumno.controller')

const express = require('express');
const router = express.Router();
//definimos las rutas para la gestion de agente
router.get('/', alumnoCtrl.getAlumnos);
router.post('/',alumnoCtrl.createAlumno);
//router.get('/:id', );
//router.put('/:id', );
//router.delete('/:id', );
module.exports = router;