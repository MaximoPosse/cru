import { useState, useEffect } from "react";
import './RegistrarAlumnos.css';

function EliminarAlumnos() {
  const [DNI, setDNI] = useState("");
  const [Nombre, setNombre] = useState("");
  const [Apellido, setApellido] = useState("");
  const [Alumnos, setAlumnos] = useState([]);

  // 🔹 Cargar alumnos al iniciar
  useEffect(() => {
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
    fetchAlumnos();
  }, []);

  // 🔹 Autocompletar nombre y apellido al seleccionar un DNI
  useEffect(() => {
    if (DNI) {
      const alumnoSeleccionado = Alumnos.find(a => a.DNI === parseInt(DNI));
      if (alumnoSeleccionado) {
        setNombre(alumnoSeleccionado.Nombre);
        setApellido(alumnoSeleccionado.Apellido);
      } else {
        setNombre("");
        setApellido("");
      }
    }
  }, [DNI, Alumnos]);

  // 🔹 Eliminar alumno
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!DNI) {
      alert('Por favor selecciona un alumno para eliminar');
      return;
    }

    if (!window.confirm(`¿Seguro que querés eliminar a ${Nombre} ${Apellido}?`))
      return;

    try {
      const response = await fetch(`http://localhost:5000/api/verAlumnos/${DNI}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.Mensaje || 'El alumno fue eliminado correctamente');
        setDNI("");
        setNombre("");
        setApellido("");
        // Recargar lista después de eliminar
        const refreshResponse = await fetch("http://localhost:5000/api/verAlumnos");
        const refreshData = await refreshResponse.json();
        setAlumnos(refreshData);
      } else {
        alert(data.Error || 'Error al eliminar el alumno');
      }
    } catch (error) {
      console.error(error);
      alert('Error de red: ' + (error.message || error));
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-header">Eliminar Alumno</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>DNI</label>
            <select
              className="form-input"
              value={DNI}
              onChange={(e) => setDNI(e.target.value)}
            >
              <option value="">Seleccionar alumno...</option>
              {Alumnos.map((alumno) => (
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
              // ---> readOnly para evitar edición
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Apellido</label>
            <input
              className="form-input"
              type="text"
              value={Apellido}
              readOnly
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn eliminar">Eliminar Alumno</button>
        </div>
      </form>
    </div>
  );
}

export default EliminarAlumnos;
