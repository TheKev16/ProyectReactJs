import { useParams } from 'react-router-dom';
import series from '../data/series';

const Detalle = () => {
  const { id } = useParams();
  const serie = series.find((s) => s.id === parseInt(id!));
  if (!serie) return <p>Película no encontrada</p>;
  return (
    <div className="container">
      <img src={serie.imagenGrande} width="800" height="600" alt={serie.nombre} />
      <h2>Película: {serie.nombre}</h2>
      <p>Año: {serie.año}</p>
      <p>Actores: {serie.actores.join(", ")}</p>
      <p>Descripción: {serie.descripcion}</p>
    </div>
  );
};
export default Detalle;