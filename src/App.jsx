import { useState, useEffect } from 'react';
import Formulario from './components/Formulario';
import ListaVehiculos from './components/ListaVehiculos';
import './App.css'; 

function App() {
  const [vehiculos, setVehiculos] = useState(() => {
    const guardados = localStorage.getItem('vehiculos');
    return guardados ? JSON.parse(guardados) : [];
  });

  const CAPACIDAD_TOTAL = 10;
  const cuposDisponibles = CAPACIDAD_TOTAL - vehiculos.length;

  useEffect(() => {
    localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
  }, [vehiculos]);

  const agregarVehiculo = (nuevoVehiculo) => {
    if (vehiculos.length < CAPACIDAD_TOTAL) {
      setVehiculos([...vehiculos, nuevoVehiculo]);
    }
  };

  return (
    <>
      <header>
        <h1>Sistema de Gestión de Estacionamientos Inteligente</h1>
      </header>

      <main>
        <section>
          <h2>Registro de Ingreso</h2>
          <p>Cupos disponibles: {cuposDisponibles} / {CAPACIDAD_TOTAL}</p>
          <Formulario agregarVehiculo={agregarVehiculo} />
        </section>

        <section>
          <h2>Vehículos en Estacionamiento</h2>
          <ListaVehiculos vehiculos={vehiculos} />
        </section>
      </main>

      
    </>
  );
}

export default App;