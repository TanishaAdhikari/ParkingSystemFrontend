import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        sessionStorage.removeItem("name");

        navigate("/");

    };

    const menuItemClass = ({ isActive }) =>
        `block px-4 py-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-200"
        }`;

    return (

        <div className="w-64 bg-white shadow-lg min-h-screen p-6">

            <h1 className="text-3xl font-bold text-blue-600 mb-10">

                🚗 Smart Parking

            </h1>

            <nav className="space-y-3">

                <NavLink to="/dashboard" className={menuItemClass}>
                    🏠 Dashboard
                </NavLink>

                <NavLink to="/admin" className={menuItemClass}>
                    👥 Registered Users
                </NavLink>

                <NavLink to="/history" className={menuItemClass}>
                    📜 Parking History
                </NavLink>

                <NavLink to="/reports" className={menuItemClass}>
                    📊 Reports
                </NavLink>

                <NavLink to="/profile" className={menuItemClass}>
                    👤 Profile
                </NavLink>

            </nav>

            <button

                onClick={logout}

                className="mt-10 w-full bg-red-600 text-white py-3 rounded-lg"

            >

                Logout

            </button>

        </div>

    );

}

export default Sidebar;