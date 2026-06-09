
import CardVehiculo from './CardVehiculo';

function ListaVehiculos({ vehiculos }) {
  return (
    <div className="contenedor-flex">
      {vehiculos.length === 0 ? (
        <p>No hay vehículos registrados en este momento.</p>
      ) : (
        vehiculos.map((vehiculo) => (
          <CardVehiculo key={vehiculo.patente} vehiculo={vehiculo} />
        ))
      )}
    </div>
  );
}

export default ListaVehiculos;