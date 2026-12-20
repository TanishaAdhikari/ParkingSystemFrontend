
import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
    const navigate = useNavigate();

    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        sessionStorage.removeItem("name");
        navigate("/");
    };

    const linkStyle = ({ isActive }) =>
        `block p-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
        }`;

    return (
        <div className="w-72 min-h-screen bg-gray-900 text-white p-6 shrink-0">

            <h1 className="text-3xl font-bold mb-10">
                👨‍💼 Admin Portal
            </h1>

            <div className="space-y-3">

                <NavLink to="/admin" end className={linkStyle}>
                    📊 Dashboard
                </NavLink>

                <NavLink to="/admin/users" className={linkStyle}>
                    👥 Registered Users
                </NavLink>

                <NavLink to="/admin/history" className={linkStyle}>
                    🚗 Parking History
                </NavLink>

                <NavLink to="/admin/reports" className={linkStyle}>
                    💰 Reports
                </NavLink>

            </div>

            <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 w-full mt-10 py-3 rounded-lg"
            >
                Logout
            </button>

        </div>
    );
}

export default AdminSidebar;
