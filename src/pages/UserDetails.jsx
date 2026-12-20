
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser } from "../services/adminService";
import AdminLayout from "../layouts/AdminLayout";

function UserDetails() {
    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getUser(id);
                setUser(response.data);
            } catch (err) {
                console.error("User details error:", err);
                setError(
                    err.response?.data?.message ||
                    "Failed to load user details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    return (
        <AdminLayout>
            <div className="text-white">
                <h1 className="text-3xl font-bold mb-8">
                    User Details
                </h1>

                {loading && <p>Loading user details...</p>}

                {error && (
                    <p className="text-red-400">{error}</p>
                )}

                {user && (
                    <div className="max-w-3xl bg-gray-800 rounded-xl p-8 shadow-lg">
                        <div className="space-y-4">
                            <p><strong>Name:</strong> {user.name}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Phone:</strong> {user.phone}</p>
                            <p><strong>Citizenship:</strong> {user.citizenshipNumber}</p>
                            <p><strong>Vehicle Number:</strong> {user.vehicleNumber}</p>
                            <p><strong>Vehicle Type:</strong> {user.vehicleType}</p>
                            <p>
                                <strong>Registered On:</strong>{" "}
                                {user.createdAt
                                    ? new Date(user.createdAt).toLocaleDateString()
                                    : "Not available"}
                            </p>
                        </div>

                        <div className="mt-8">
                            <h2 className="text-xl font-bold mb-4">
                                Driving License
                            </h2>

                            {user.licensePhoto ? (
                                <img
                                    src={`http://localhost:5000/uploads/${user.licensePhoto}`}
                                    alt="Driving License"
                                    className="rounded-xl border border-gray-600 w-96"
                                />
                            ) : (
                                <p className="text-gray-400">
                                    No License Uploaded
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

export default UserDetails;
