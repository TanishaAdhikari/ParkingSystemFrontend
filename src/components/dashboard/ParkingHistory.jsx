import React, { useEffect, useState } from "react";
import { getParkingHistory } from "../../services/parkingService.js";

function ParkingHistory() {

    const [history, setHistory] = useState([]);

    useEffect(() => {

        fetchHistory();

    }, []);

    const fetchHistory = async () => {

        try {

            const response = await getParkingHistory();

            setHistory(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

            <h2 className="text-2xl font-bold mb-6">

                📜 Parking History

            </h2>

            <div className="overflow-x-auto">

                <table className="w-full border-collapse">

                    <thead>

                        <tr className="bg-gray-100">

                            <th className="border p-3">Vehicle</th>

                            <th className="border p-3">Type</th>

                            <th className="border p-3">Slot</th>

                            <th className="border p-3">Entry</th>

                            <th className="border p-3">Exit</th>

                            <th className="border p-3">Duration</th>

                            <th className="border p-3">Fee</th>

                        </tr>

                    </thead>

                    <tbody>

                        {history.map((item) => (

                            <tr key={item._id}>

                                <td className="border p-3">

                                    {item.vehicleNumber}

                                </td>

                                <td className="border p-3">

                                    {item.vehicleType}

                                </td>

                                <td className="border p-3">

                                    {item.slotId}

                                </td>

                                <td className="border p-3">

                                    {new Date(item.entryTime).toLocaleString()}

                                </td>

                                <td className="border p-3">

                                    {new Date(item.exitTime).toLocaleString()}

                                </td>

                                <td className="border p-3">

                                    {item.duration} min

                                </td>

                                <td className="border p-3 font-bold text-green-700">

                                    Rs. {item.amountPaid}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ParkingHistory;