const express= require('express')
const router= express.Router();
const ruta=require('../Controllers/VerTablaAlumno.Controller')
router.get('/verAlumnos', ruta.VerTablaAlumnos)
router.post('/verAlumnos', ruta.RegistrarAlumnos)
router.put('/verAlumnos/:DNI', ruta.ModificarAlumno)
router.delete('/verAlumnos/:DNI', ruta.EliminarAlumno)
module.exports = router;