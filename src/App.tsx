import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="container mt-4">
      <h1>Bienvenido a la Web all in one</h1>
      <p>Explora películas, ordena combos y mucho más.</p>
      <div className="mt-4"> 

		  <nav>
      <Link to="/combos">
        <button>Ir a Combos</button>
      </Link> 
	   <Link to="/combos" style={{ marginLeft: '20px' }}>Combos</Link>
    </nav>
      <Link to="/factura"><button>Ver Factura</button></Link>

      </div>
    </div> 
	
  );
} 

export default App;
