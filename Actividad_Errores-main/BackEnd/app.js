
const express = require('express')
const App = express()
require('dotenv').config()
const PORT = process.env.PORT || 5000
const cors = require('cors')

App.use(cors())
App.use(express.json())
const ruta = require('./Routers/VerTablaAlumno.Router')
App.use('/api/', ruta)
App.listen(PORT, () => {
    console.log(`🚀 Corriendo el Servidor en: http://localhost:${PORT}`)
}) 