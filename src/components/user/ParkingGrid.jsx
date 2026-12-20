import ParkingCard from "../dashboard/ParkingCard";

function ParkingGrid({ slots , onReserve, 
  onVehicleEntry, 
  onVehicleExit}) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {slots.map((slot) => (

        <ParkingCard
          key={slot._id}
          slot={slot}
          onReserve={onReserve}
          onVehicleEntry={onVehicleEntry}
          onVehicleExit={onVehicleExit}
        />

      ))}

    </div>

  );

}

export default ParkingGrid;