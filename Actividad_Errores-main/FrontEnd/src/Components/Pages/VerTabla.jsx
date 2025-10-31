// ---> Axios para hacer peticiones HTTP
import axios from 'axios'
import { useEffect ,useState} from 'react'

function VerTabla() {
    // ---> State para guardar los datos de los alumnos
    const [Alumnos, setAlumnos] = useState([])
    // ---> Utilizamos useEffect para cargar los datos al cargar el componente
    useEffect(() => {
        const Servidor = async () => {
            try {
                // ---> Hacemos la peticion al servidor (BackEnd)
                const respuesta = await axios.get('http://localhost:5000/api/verAlumnos')
                // ---> Guardamos los datos en el state
                setAlumnos(respuesta.data)
            }
            catch (error) {
                console.error('❗ Error al cargar los datos', error)
            }
        }
      
        Servidor()

    }, [])
    return (
        <>
           
            <table className="datos">
               
                <thead>
                    <tr>
                        <th>DNI</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                    </tr>
                </thead>
              
                <tbody>
                    {/* Recorremos cada datos de la Base de Datos (Servidor BackEnd) */}
                    {Alumnos.map((i) => (
                        //---> KEY es un identificador unico para cada elemento
                        <tr key={i.DNI}>
                            {/* Taraemos cada elemento */}
                            <td>{i.DNI}</td>
                            <td>{i.Nombre}</td>
                            <td>{i.Apellido}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default VerTabla