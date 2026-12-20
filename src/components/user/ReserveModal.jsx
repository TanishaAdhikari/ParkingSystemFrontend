
import { useState } from "react";

function ReserveModal({
    slotId,
    vehicleNumber,
    vehicleType,
    onClose,
    onReserve
}) {
    const [vehicleChoice, setVehicleChoice] = useState("registered");
    const [otherVehicleNumber, setOtherVehicleNumber] = useState("");
    const [otherVehicleType, setOtherVehicleType] = useState("Car");

    const handleSubmit = () => {
        let selectedNumber;
        let selectedType;

        if (vehicleChoice === "registered") {
            selectedNumber = vehicleNumber;
            selectedType = vehicleType;

            if (!selectedNumber || !selectedType) {
                alert("No registered vehicle found. Please update your profile.");
                return;
            }
        } else {
            selectedNumber = otherVehicleNumber.trim();
            selectedType = otherVehicleType;

            if (!selectedNumber) {
                alert("Please enter the other vehicle number.");
                return;
            }
        }

        onReserve({
            slotId,
            vehicleMode: vehicleChoice,
            vehicleNumber: selectedNumber,
            vehicleType: selectedType
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">

                <h2 className="text-2xl font-bold mb-5">
                    🚗 Reserve Parking
                </h2>

                <p className="mb-4">
                    Slot: <strong>{slotId}</strong>
                </p>

                <h3 className="font-semibold mb-3">
                    Select your vehicle
                </h3>

                {/* Registered vehicle option */}
                <button
                    type="button"
                    onClick={() => setVehicleChoice("registered")}
                    className={`w-full text-left border rounded-lg p-3 mb-3 ${
                        vehicleChoice === "registered"
                            ? "border-blue-600 bg-blue-50"
                            : "border-gray-300"
                    }`}
                >
                    <div className="flex justify-between">
                        <strong>My registered vehicle</strong>
                        {vehicleChoice === "registered" && (
                            <span className="text-blue-600">✓ Selected</span>
                        )}
                    </div>

                    <p className="mt-2">
                        {vehicleNumber || "No vehicle registered"}
                    </p>

                    <p className="text-sm text-gray-500">
                        {vehicleType || ""}
                    </p>
                </button>

                {/* Other vehicle option */}
                <button
                    type="button"
                    onClick={() => setVehicleChoice("other")}
                    className={`w-full text-left border rounded-lg p-3 mb-3 ${
                        vehicleChoice === "other"
                            ? "border-blue-600 bg-blue-50"
                            : "border-gray-300"
                    }`}
                >
                    <div className="flex justify-between">
                        <strong>Use another vehicle</strong>
                        {vehicleChoice === "other" && (
                            <span className="text-blue-600">✓ Selected</span>
                        )}
                    </div>

                    <p className="text-sm text-gray-500 mt-1">
                        I am using a different vehicle today.
                    </p>
                </button>

                {vehicleChoice === "other" && (
                    <div className="mt-3">
                        <label className="block font-medium mb-2">
                            Vehicle number
                        </label>

                        <input
                            type="text"
                            placeholder="Enter vehicle number"
                            value={otherVehicleNumber}
                            onChange={(e) =>
                                setOtherVehicleNumber(e.target.value)
                            }
                            className="w-full border rounded-lg p-2 mb-4"
                        />

                        <label className="block font-medium mb-2">
                            Vehicle type
                        </label>

                        <select
                            value={otherVehicleType}
                            onChange={(e) =>
                                setOtherVehicleType(e.target.value)
                            }
                            className="w-full border rounded-lg p-2 mb-5"
                        >
                            <option value="Car">Car</option>
                            <option value="Bike">Bike</option>
                            <option value="Jeep">Jeep</option>
                            <option value="Bus">Bus</option>
                        </select>
                    </div>
                )}

                <div className="flex gap-3 mt-4">
                    <button
                        onClick={handleSubmit}
                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                    >
                        Reserve
                    </button>

                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-500 text-white py-2 rounded-lg"
                    >
                        Cancel
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ReserveModal;
