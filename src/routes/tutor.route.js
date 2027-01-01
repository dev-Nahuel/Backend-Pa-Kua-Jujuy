const tutorCtrl = require('./../../src/controllers/tutor.controller')

const express = require('express');
const router = express.Router();

//definimos las rutas para la gestion de tutor
router.get('/',tutorCtrl.getTutors);
router.post('/',tutorCtrl.createTutor);
router.get('/:id',tutorCtrl.getTutor);
router.put('/:id',tutorCtrl.editTutor);
router.delete('/:id',tutorCtrl.deleteTutor); 
module.exports = router;
