
import React, { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

function AdminDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/admin/dashboard");
                setDashboard(response.data);
            } catch (err) {
                console.error(err);
                setError(
                    err.response?.data?.message ||
                    "Failed to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <AdminLayout>
            <div className="text-white">

                <h1 className="text-3xl font-bold mb-8">
                    Admin Dashboard
                </h1>

                {loading && <p>Loading dashboard...</p>}

                {error && (
                    <p className="text-red-400">{error}</p>
                )}

                {dashboard && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                            <div className="bg-blue-700 rounded-xl p-6">
                                <h2>Total Slots</h2>
                                <p className="text-4xl font-bold mt-3">
                                    {dashboard.totalSlots ?? 0}
                                </p>
                            </div>

                            <div className="bg-green-700 rounded-xl p-6">
                                <h2>Available</h2>
                                <p className="text-4xl font-bold mt-3">
                                    {dashboard.available ?? 0}
                                </p>
                            </div>

                            <div className="bg-yellow-600 rounded-xl p-6">
                                <h2>Reserved</h2>
                                <p className="text-4xl font-bold mt-3">
                                    {dashboard.reserved ?? 0}
                                </p>
                            </div>

                            <div className="bg-red-700 rounded-xl p-6">
                                <h2>Occupied</h2>
                                <p className="text-4xl font-bold mt-3">
                                    {dashboard.occupied ?? 0}
                                </p>
                            </div>

                        </div>

<div className="mt-8 bg-gray-800 rounded-xl p-6">
    <h2 className="text-xl font-bold mb-5">
        Active Reservations
    </h2>

    {dashboard.reservationDetails?.length > 0 ? (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-gray-600 text-gray-300">
                        <th className="p-3">User</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">Slot</th>
                        <th className="p-3">Vehicle Number</th>
                        <th className="p-3">Vehicle Type</th>
                        <th className="p-3">Reserved At</th>
                        <th className="p-3">Expires At</th>
                    </tr>
                </thead>

                <tbody>
                    {dashboard.reservationDetails.map((reservation) => (
                        <tr
                            key={reservation._id}
                            className="border-b border-gray-700 hover:bg-gray-700"
                        >
                            <td className="p-3">
                                {reservation.userId?.name || "Unknown"}
                            </td>

                            <td className="p-3">
                                {reservation.userId?.email || "-"}
                            </td>

                            <td className="p-3">
                                {reservation.userId?.phone || "-"}
                            </td>

                            <td className="p-3 font-bold text-yellow-400">
                                {reservation.slotId}
                            </td>

                            <td className="p-3">
                                {reservation.vehicleNumber}
                            </td>

                            <td className="p-3">
                                {reservation.vehicleType}
                            </td>

                            <td className="p-3">
                                {reservation.reservedAt
                                    ? new Date(reservation.reservedAt).toLocaleString()
                                    : "-"}
                            </td>

                            <td className="p-3">
                                {reservation.expiresAt
                                    ? new Date(reservation.expiresAt).toLocaleString()
                                    : "-"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    ) : (
        <p className="text-gray-400">
            No active reservations.
        </p>
    )}
</div>

                        <div className="mt-8 bg-gray-800 rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-3">
                                Total Revenue
                            </h2>

                            <p className="text-3xl text-green-400 font-bold">
                                Rs. {dashboard.totalRevenue ?? 0}
                            </p>
                        </div>

                        <div className="mt-8 bg-gray-800 rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-5">
                                Active Parking Sessions
                            </h2>

                            {dashboard.activeSessions?.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-gray-600">
                                                <th className="p-3">Slot</th>
                                                <th className="p-3">User</th>
                                                <th className="p-3">Entry Time</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {dashboard.activeSessions.map((session) => (
                                                <tr
                                                    key={session._id}
                                                    className="border-b border-gray-700"
                                                >
                                                    <td className="p-3">
                                                        {session.slotId}
                                                    </td>

                                                    <td className="p-3">
                                                        {session.userId?.name || "Unknown"}
                                                    </td>

                                                    <td className="p-3">
                                                        {new Date(
                                                            session.entryTime
                                                        ).toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-gray-400">
                                    No active parking sessions.
                                </p>
                            )}
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;
