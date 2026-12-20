import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../../services/adminService";

function UserTable() {

    const [users, setUsers] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const response = await getUsers();

            setUsers(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Failed to load users");

        }

    };

    return (

        <div className="bg-white text-gray-900 rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-3xl font-bold">

                    👥 Registered Users

                </h2>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full border border-gray-300 text-gray-900">

                    <thead>

                        <tr className="bg-blue-600 text-white">

                            <th className="p-3 border">Name</th>

                            <th className="p-3 border">Phone</th>

                            <th className="p-3 border">Vehicle Number</th>

                            <th className="p-3 border">Vehicle Type</th>

                            <th className="p-3 border">Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="5"
                                    className="text-center p-6"
                                >

                                    No Registered Users

                                </td>

                            </tr>

                        ) : (

                            users.map((user) => (

                                <tr
                                    key={user._id}
                                    className="hover:bg-gray-100"
                                >

                                    <td className="border p-3 text-gray-900 font-semibold">

                                        {user.name}

                                    </td>

                                    <td className="border p-3 text-gray-900">

                                        {user.phone}

                                    </td>

                                    <td className="border p-3 text-gray-900">

                                        {user.vehicleNumber}

                                    </td>

                                    <td className="border p-3 text-gray-900">

                                        {user.vehicleType}

                                    </td>

                                    <td className="border p-3 text-center">

                                        <button

                                            onClick={() =>
                                                navigate(`admin/users/${user._id}`)
                                            }

                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"

                                        >

                                            View Details

                                        </button>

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

export default UserTable;