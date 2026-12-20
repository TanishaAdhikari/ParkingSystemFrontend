import { NavLink, useNavigate } from "react-router-dom";

function UserSidebar() {

    const navigate = useNavigate();

    const logout = () => {

        sessionStorage.removeItem("token");

        navigate("/");

    };

    return (

        <div className="w-64 bg-blue-700 text-white p-6">

            <h1 className="text-3xl font-bold mb-10">

                🚗 User Portal

            </h1>

            <div className="space-y-3">

                <NavLink
                    to="/dashboard"
                    className="block hover:bg-blue-500 p-3 rounded"
                >
                    🏠 Dashboard
                </NavLink>

                <NavLink
                    to="/user/history"
                    className="block hover:bg-blue-500 p-3 rounded"
                >
                    📜 My Parking History
                </NavLink>

                <NavLink
                    to="/profile"
                    className="block hover:bg-blue-500 p-3 rounded"
                >
                    👤 My Profile
                </NavLink>

            </div>

            <button

                onClick={logout}

                className="bg-red-600 w-full mt-10 py-3 rounded"

            >

                Logout

            </button>

        </div>

    );

}

export default UserSidebar;