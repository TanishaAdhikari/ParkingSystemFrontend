import React from "react";
function ParkingCard({ slot, onReserve, 
    onVehicleEntry, onVehicleExit }) {

    const getColor = () => {

        switch (slot.status) {

            case "Available":

                return "border-green-500";

            case "Reserved":

                return "border-yellow-500";

            default:

                return "border-red-500";

        }

    };

    return (

        <div className={`bg-white rounded-xl shadow-lg p-6 border-l-8 ${getColor()}`}>

            <h1 className="text-3xl font-bold">

                {slot.slotId}

            </h1>

            <p className="mt-3 text-gray-700">

                {slot.status}

            </p>

            {

                slot.status === "Available" && (

                    <button

                        onClick={() => onReserve(slot.slotId)}

                        className="mt-5 w-full bg-blue-600 text-white rounded-lg py-2"

                    >

                        Reserve

                    </button>

                )

            }

            

                {
    slot.status === "Reserved" && (

        <button

            onClick={() => onVehicleEntry(slot.sensorId)}

            className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg"

        >

            🚗 Vehicle Arrived

        </button>

    )
}

   {
    slot.status === "Occupied" && (

        <button

            onClick={() => onVehicleExit(slot.sensorId)}

            className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg"

        >

            🚙 Vehicle Exit

        </button>

    )
}             

            

            
        </div>

    );

}

export default ParkingCard;