import { Link } from 'react-router-dom';
import series from '../data/series';

const Lista = () => {
  return (
    <div className="container">
      <h1>Nuestra seleccion de películas animadas</h1>
      <div className="row">
        {series.map((serie) => (
          <div key={serie.id} className="col-md-5 mb-4">
            <Link to={`/detalle/${serie.id}`}>
              <img src={serie.imagenMini} width="300" height="200" alt={serie.nombre} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Lista;