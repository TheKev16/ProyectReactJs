import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Factura = () => {
  const [cliente, setCliente] = useState('');
  const [plato, setPlato] = useState('');
  const [opciones, setOpciones] = useState<string[]>([]);
  const [bebida, setBebida] = useState('');
  const [subtotal, setSubtotal] = useState(0);
  const navigate = useNavigate();

  // Precios base (puedes ajustarlos si lo deseas)
  const preciosPlato: { [key: string]: number } = {
    'Pollo en salsa blanca con hongos': 3500,
    'Costilla de cerdo agridulce': 3600,
    'Pescado en salsa de ostiones': 3500,
    'Beefsteack a la barbacoa': 3700,
  };

  const preciosOpcionales: { [key: string]: number } = {
    'Aros de Cebolla': 500,
    'Vinagreta': 300,
    'Verduras al vapor': 600,
    'Tortilla casera': 400,
    'Puré nuestra tierra': 850,
  };

  const preciosBebida: { [key: string]: number } = {
    'Gaseosa': 500,
    'Natural (500 ml)': 650,
    'Café negro': 550,
    'Café con leche': 600,
    'Agua (250 ml)': 350,
  };

  useEffect(() => {
    const datos = localStorage.getItem('pedido');
    if (datos) {
      const pedido = JSON.parse(datos);
      setCliente(pedido.cliente);
      setPlato(pedido.plato);
      setOpciones(pedido.opciones);
      setBebida(pedido.bebida);

      const totalOpcionales = pedido.opciones.reduce(
        (acum: number, op: string) => acum + (preciosOpcionales[op] || 0),
        0
      );

      const subtotalCalc =
        (preciosPlato[pedido.plato] || 0) +
        totalOpcionales +
        (preciosBebida[pedido.bebida] || 0);

      setSubtotal(subtotalCalc);
    }

    // Temporizador de 10 segundos para volver a combos
    const timer = setTimeout(() => {
      localStorage.removeItem('pedido');
      navigate('/combos');
    }, 30000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const impuestos = subtotal * 0.15;
  const total = subtotal + impuestos;
  const fecha = new Date().toLocaleString();

  return (
    <div className="container">
      <h2>Universidad Técnica Nacional</h2>
      <h3>Sistema Integrado de Sodas Universitaria</h3>
      <hr />
      <h4>Factura: 00000001</h4>
      <p><strong>Fecha:</strong> {fecha}</p>
      <p><strong>Cliente:</strong> {cliente}</p>

      <p><strong>Plato Fuerte:</strong> {plato} - ₡{preciosPlato[plato]?.toFixed(2)}</p>

      {opciones.length > 0 && (
        <>
          <p><strong>Opcionales:</strong></p>
          <ul>
            {opciones.map((op, index) => (
              <li key={index}>
                {op} - ₡{preciosOpcionales[op]?.toFixed(2)}
              </li>
            ))}
          </ul>
        </>
      )}

      <p><strong>Bebida:</strong> {bebida} - ₡{preciosBebida[bebida]?.toFixed(2)}</p>

      <hr />
      <p><strong>Subtotal:</strong> ₡{subtotal.toFixed(2)}</p>
      <p><strong>Impuestos (15% IVA):</strong> ₡{impuestos.toFixed(2)}</p>
      <p><strong>Total:</strong> ₡{total.toFixed(2)}</p>

      <p style={{ marginTop: '1rem', color: 'gray' }}>
        Esta factura se cerrará automáticamente en 30 segundos...
      </p>
    </div>
  );
};

export default Factura;
