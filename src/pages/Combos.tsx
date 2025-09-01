import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Combos = () => {
  const [cliente, setCliente] = useState('');
  const [plato, setPlato] = useState('');
  const [opciones, setOpciones] = useState<string[]>([]);
  const [bebida, setBebida] = useState('');
  const navigate = useNavigate();

  const handleOpciones = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setOpciones(prev =>
      e.target.checked ? [...prev, value] : prev.filter(o => o !== value)
    );
  };

  const handleSubmit = () => {
    if (!cliente || !plato || !bebida) {
      alert('Por favor complete todos los campos obligatorios.');
      return;
    }

    const pedido = {
      cliente,
      plato,
      opciones,
      bebida,
    };

    localStorage.setItem('pedido', JSON.stringify(pedido));
    navigate('/factura');
  };

  const handleReset = () => {
    setCliente('');
    setPlato('');
    setOpciones([]);
    setBebida('');
  };

  return (
    <div className="container">
      <h2>Orden de Combo</h2>

      <label><strong>Cliente:</strong></label><br />
      <input
        type="text"
        value={cliente}
        onChange={e => setCliente(e.target.value)}
        required
        placeholder="Ingrese su nombre"
      />

      <h4>Plato Fuerte</h4>
      <select value={plato} onChange={e => setPlato(e.target.value)} required>
        <option value="">Seleccione</option>
        <option>Pollo en salsa blanca con hongos</option>
        <option>Costilla de cerdo agridulce</option>
        <option>Pescado en salsa de ostiones</option>
        <option>Beefsteack a la barbacoa</option>
      </select>

      <h4>Opcionales</h4>
      {[
        'Aros de Cebolla',
        'Vinagreta',
        'Verduras al vapor',
        'Tortilla casera',
        'Puré nuestra tierra',
      ].map((op, i) => (
        <div key={i}>
          <input
            type="checkbox"
            id={`op-${i}`}
            value={op}
            checked={opciones.includes(op)}
            onChange={handleOpciones}
          />
          <label htmlFor={`op-${i}`}> {op}</label>
        </div>
      ))}

      <h4>Bebidas</h4>
      {[
        'Gaseosa',
        'Natural (500 ml)',
        'Café negro',
        'Café con leche',
        'Agua (250 ml)',
      ].map((beb, i) => (
        <div key={i}>
          <input
            type="radio"
            name="bebida"
            id={`bebida-${i}`}
            value={beb}
            checked={bebida === beb}
            onChange={e => setBebida(e.target.value)}
          />
          <label htmlFor={`bebida-${i}`}> {beb}</label>
        </div>
      ))}

      <br />
      <button onClick={handleReset}>CANCELAR</button>
      <button onClick={handleSubmit}>ACEPTAR</button>
    </div>
  );
};

export default Combos;
