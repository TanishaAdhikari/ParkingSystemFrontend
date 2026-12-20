
import React, { useEffect, useState } from "react";
import axios from "axios";
import UserLayout from "../layouts/UserLayout";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = sessionStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:5000/api/user/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <UserLayout><div className="p-6">Loading profile...</div></UserLayout>;
    }

    if (error) {
        return <UserLayout><div className="p-6 text-red-500">{error}</div></UserLayout>;
    }

    return (
        <UserLayout>
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6">My Profile</h1>

                <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold">{user.name}</h2>
                        <p className="text-gray-500">{user.email}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <p className="text-gray-500 text-sm">Phone</p>
                            <p className="font-medium">{user.phone}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Citizenship Number</p>
                            <p className="font-medium">{user.citizenshipNumber}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Vehicle Number</p>
                            <p className="font-medium">{user.vehicleNumber}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Vehicle Type</p>
                            <p className="font-medium">{user.vehicleType}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Account Role</p>
                            <p className="font-medium">{user.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}

export default Profile;
