import React from "react";

function ActiveParkingCard({ session }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border-l-8 border-red-500 p-6 hover:shadow-xl transition">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold">
            🚗 Slot {session.slotId}
          </h2>

          <p className="text-gray-500 mt-1">
            🟢 Occupied
          </p>
        </div>

        <div className="text-5xl">
          🚙
        </div>

      </div>

      <hr className="my-5" />

      <div className="space-y-3">

        <p>
          <strong>Vehicle Number:</strong> {session.vehicleNumber}
        </p>

        <p>
          <strong>Vehicle Type:</strong> {session.vehicleType}
        </p>

        <p>
          <strong>Entry Time:</strong>{" "}
          {new Date(session.entryTime).toLocaleTimeString()}
        </p>

        <p>
          <strong>Parking Time:</strong>{" "}
          {session.currentDuration} Minutes
        </p>

      </div>

      <div className="mt-6 bg-green-100 rounded-xl p-4">

        <h3 className="text-xl font-bold text-green-700">

          Current Fee

        </h3>

        <p className="text-3xl font-bold text-green-800">

          Rs. {session.currentFee}

        </p>

      </div>

    </div>
  );
}

export default ActiveParkingCard;