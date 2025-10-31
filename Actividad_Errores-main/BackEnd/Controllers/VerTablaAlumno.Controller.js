
const db = require('../Server/database')

exports.VerTablaAlumnos = (req, res) => {
    const query = 'SELECT * FROM Alumnos';
    
    db.all(query, [], (Error, Tabla) => {
        if (Error) {
            return res.status(500).json({ Error: '❗ Error en la Carga de la Tabla de la BD' })
        }
        else {
            res.json(Tabla)
        }
    })
}

exports.RegistrarAlumnos = (req, res) => {
    const { DNI, Nombre, Apellido } = req.body;
    
    const query = 'INSERT INTO Alumnos(DNI, Nombre, Apellido) VALUES(?, ?, ?)';
    
    db.run(query, [DNI, Nombre, Apellido], function (Error) {
        if (Error) {
            return res.status(500).json({ Error: '❗ Error en la Carga de datos' })
        }
        else {
            res.json({
                Mensaje: 'Datos Registrados',
                ID: this.lastID
            })
        }
    })
}


exports.EliminarAlumno = (req, res) => {
    const { DNI } = req.params;
    const query = 'DELETE FROM Alumnos WHERE DNI = ?';
    db.run(query, [DNI], function (Error) {
        if (Error) {
            return res.status(500).json({ Error: '❗ Error al eliminar el alumno' });
        } else {
            res.json({
                Mensaje: 'Alumno eliminado correctamente',
                Cambios: this.changes
            });
        }
    });
}

exports.ModificarAlumno = (req, res) => {
    const { DNI } = req.params;
    const { Nombre, Apellido } = req.body;

    const query = 'UPDATE Alumnos SET Nombre = ?, Apellido = ? WHERE DNI = ?';
    db.run(query, [Nombre, Apellido, DNI], function (Error) {
        if (Error) {
            return res.status(500).json({ Error: '❗ Error al modificar el alumno' });
        } else {
            res.json({
                Mensaje: 'Alumno modificado correctamente',
                Cambios: this.changes
            });
        }
    });
};


