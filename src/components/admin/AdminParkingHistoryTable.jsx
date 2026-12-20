
import React, { useEffect, useState } from "react";
import { getAllParkingHistory } from "../../services/adminService";

function AdminParkingHistoryTable() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await getAllParkingHistory();
            setHistory(response.data);
        } catch (error) {
            console.error("Failed to fetch parking history:", error);
            setError(
                error.response?.data?.message ||
                "Failed to load parking history."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p className="text-white">Loading history...</p>;

    if (error) return <p className="text-red-400">{error}</p>;

    return (
        <div className="bg-white text-gray-900 rounded-xl shadow-lg p-6 mt-8">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-gray-900">
                    <thead>
                        <tr className="bg-gray-100 text-gray-900">
                            <th className="border p-3 text-black">User</th>
                            <th className="border p-3 text-black">Vehicle</th>
                            <th className="border p-3 text-black">Type</th>
                            <th className="border p-3 text-black">Slot</th>
                            <th className="border p-3 text-black">Entry</th>
                            <th className="border p-3 text-black">Exit</th>
                            <th className="border p-3 text-black">Duration</th>
                            <th className="border p-3 text-black">Fee</th>
                        </tr>
                    </thead>

                    <tbody>
                        {history.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="text-center p-6">
                                    No parking history found.
                                </td>
                            </tr>
                        ) : (
                            history.map((item) => (
                                <tr key={item._id} className="hover:bg-gray-100">
                                    <td className="border p-3">
                                        {item.userId?.name || "Unknown"}
                                    </td>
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
                                        {item.entryTime
                                            ? new Date(item.entryTime).toLocaleString()
                                            : "-"}
                                    </td>
                                    <td className="border p-3">
                                        {item.exitTime
                                            ? new Date(item.exitTime).toLocaleString()
                                            : "Still parked"}
                                    </td>
                                    <td className="border p-3">
                                        {item.duration ?? "-"} min
                                    </td>
                                    <td className="border p-3 font-bold text-green-700">
                                        Rs. {item.amountPaid ?? 0}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminParkingHistoryTable;
