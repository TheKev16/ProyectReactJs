	  import ReactDOM from 'react-dom/client'; 
	  import './index.css'
      import Lista from './pages/Lista';
      import Detalle from './pages/Detalle';
      import Combos from './pages/Combos'; 
	  import App from './App';
	  import NavBar from "./components/navBar"; 
	  import { Link } from 'react-router-dom';
	  import Factura from './pages/Factura'
	  
	  import { BrowserRouter, Routes, Route } from 'react-router-dom';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <BrowserRouter>
  <nav>
	 <Link to="/combos" style={{ marginLeft: '10px' }}>Combos</Link> 
  </nav>
    <NavBar />
    <Routes>
      <Route path="/" element={<Lista />} />
      <Route path="/detalle/:id" element={<Detalle />} />
      <Route path="/combos" element={<Combos />} /> 
	  <Route path="/factura" element={<Factura />} />
	  <Route path="/inicio" element={<App />} /> 
    </Routes>
  </BrowserRouter>
);