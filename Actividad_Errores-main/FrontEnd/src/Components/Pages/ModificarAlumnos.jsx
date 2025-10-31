import { useState, useEffect } from "react";
import './RegistrarAlumnos.css';

function ModificarAlumnos() {
  const [DNI, setDNI] = useState("");
  const [Nombre, setNombre] = useState("");
  const [Apellido, setApellido] = useState("");
  const [alumnos, setAlumnos] = useState([]);

  // 🔹 Obtener lista de alumnos
  const fetchAlumnos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/verAlumnos");
      const data = await response.json();
      setAlumnos(data);
    } catch (error) {
      console.error("Error al obtener alumnos:", error);
      alert("No se pudieron cargar los alumnos");
    }
  };

  useEffect(() => {
    fetchAlumnos();
  }, []);

  // 🔹 Autocompletar nombre y apellido al elegir DNI
  useEffect(() => {
    if (DNI) {
      const alumnoSeleccionado = alumnos.find(a => a.DNI === parseInt(DNI));
      if (alumnoSeleccionado) {
        setNombre(alumnoSeleccionado.Nombre);
        setApellido(alumnoSeleccionado.Apellido);
      } else {
        setNombre("");
        setApellido("");
      }
    }
  }, [DNI, alumnos]);

  // 🔹 Modificar alumno
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ---> .trim() sirve para eliminar espacios en blanco al inicio y final
    if (!DNI || !Nombre.trim() || !Apellido.trim()) {
      alert('Por favor completa DNI, Nombre y Apellido');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/verAlumnos/${DNI}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        // 🔸 Mandamos solo los campos a modificar
        body: JSON.stringify({ Nombre, Apellido })
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.Mensaje || 'El alumno fue modificado correctamente');
        await fetchAlumnos(); // 🔄 refrescamos lista actualizada
      } else {
        alert(data.Error || 'Error al modificar el alumno');
      }
    } catch (error) {
      console.error(error);
      alert('Error de red: ' + (error.message || error));
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-header">Modificar Alumno</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* 🔽 Select con DNI */}
          <div className="form-group">
            <label>DNI</label>
            <select
              className="form-input"
              value={DNI}
              onChange={(e) => setDNI(e.target.value)}
            >
              <option value="">Seleccionar alumno...</option>
              {alumnos.map((alumno) => (
                <option key={alumno.DNI} value={alumno.DNI}>
                  {alumno.DNI}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Nombre</label>
            <input
              className="form-input"
              type="text"
              value={Nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Apellido</label>
            <input
              className="form-input"
              type="text"
              value={Apellido}
              onChange={(e) => setApellido(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">Modificar Alumno</button>
        </div>
      </form>
    </div>
  );
}

export default ModificarAlumnos;
