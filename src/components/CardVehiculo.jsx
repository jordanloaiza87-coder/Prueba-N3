function CardVehiculo({ vehiculo }) {
  return (
    <div className={`card ${vehiculo.permanente ? 'card-permanente' : 'card-visita'}`}>
      <h3>{vehiculo.patente}</h3>
      <p>Tipo: {vehiculo.permanente ? 'Permanente' : 'Visita'}</p>
    </div>
  );
}

export default CardVehiculo;