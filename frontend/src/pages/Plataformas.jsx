import { useEffect, useState } from "react";
const API = "http://localhost:3001/plataformas";

const Plataformas = () => {
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getDatos = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setDatos(data);
      console.log(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  useEffect(() => {
    getDatos();
  }, []);
  if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }
  return (
    <div>
        <h3 className="titulo">Plataformas</h3>
        <div className="contenedor">
            <table className="table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Estatus</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((item) => (
                        <tr key={item.idplataforma}>
                            <td>{item.idplataforma}</td>
                            <td>{item.estatus}</td>
                            <td>{item.nombre}</td>
                            <td>{item.descripcion}</td>
                        </tr>
                    ))}
                </tbody>


            </table>
        </div>
    </div>
  );
};

export default Plataformas;
