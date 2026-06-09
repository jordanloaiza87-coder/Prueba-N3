import { useState } from 'react';

function Formulario({ agregarVehiculo }) {
  const [patente, setPatente] = useState('');
  const [permanente, setPermanente] = useState(false);
  const [error, setError] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!patente.trim()) {
      setError('El campo patente no puede estar vacío');
      return;
    }

    const regexPatente = /^[a-zA-Z]{4}\d{2}$/;
    if (!regexPatente.test(patente)) {
      setError('La patente debe tener 4 letras y 2 números');
      return;
    }

    agregarVehiculo({ patente: patente.toUpperCase(), permanente });
    setPatente('');
    setPermanente(false);
    setError('');
  };

  return (
    <form onSubmit={manejarEnvio}>
      <div>
        <label htmlFor="patente">Patente:</label>
        <input
          type="text"
          id="patente"
          value={patente}
          onChange={(e) => setPatente(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="permanente">Vehículo Permanente:</label>
        <input
          type="checkbox"
          id="permanente"
          checked={permanente}
          onChange={(e) => setPermanente(e.target.checked)}
        />
      </div>
      {error && <p className="error-texto">{error}</p>}
      <button type="submit">Registrar</button>
    </form>
  );
}

export default Formulario;