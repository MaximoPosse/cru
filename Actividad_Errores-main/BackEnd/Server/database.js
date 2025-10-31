const sqlite3 = require('sqlite3')
const path = require('path')
const dbubicacion = path.join(__dirname, './escuela.db')
const db = new sqlite3.Database(dbubicacion, (Error) => {
    if (Error) {
        console.error('❗ No se pudo crear la BD', Error)
    }
    else {
        console.log('✔ se creo correctamente la BD')
    }
})

db.run(
    `
        CREATE TABLE IF NOT EXISTS Alumnos(
            DNI INTEGER PRIMARY KEY AUTOINCREMENT,
            Nombre TEXT,
            Apellido TEXT
        )`,
    (Error) => {
        if (Error) {
            console.error('Error al crear la tabla:', Error)
        } else {
            console.log('Tabla Alumnos creada o ya existe')
        }
    }
)

module.exports = db