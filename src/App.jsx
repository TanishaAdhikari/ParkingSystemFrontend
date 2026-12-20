
import React from "react";
import { Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import UserDetails from "./pages/UserDetails";
import Reports from "./pages/Reports";

import UserParkingHistory from "./pages/UserParkingHistory";
import AdminParkingHistory from "./pages/AdminParkingHistory";

import AdminRoute from "./components/AdminRoute";
import UserRoute from "./components/UserRoute";

function App() {
    return (
        <Routes>

            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* USER PORTAL */}

            <Route
                path="/dashboard"
                element={
                    <UserRoute>
                        <Dashboard />
                    </UserRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <UserRoute>
                        <Profile />
                    </UserRoute>
                }
            />

            <Route
                path="/user/history"
                element={
                    <UserRoute>
                        <UserParkingHistory />
                    </UserRoute>
                }
            />

            {/* ADMIN PORTAL */}

            <Route
                path="/admin"
                element={
                    <AdminRoute>
                        <AdminDashboard />
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/users"
                element={
                    <AdminRoute>
                        <AdminUsers />
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/users/:id"
                element={
                    <AdminRoute>
                        <UserDetails />
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/history"
                element={
                    <AdminRoute>
                        <AdminParkingHistory />
                    </AdminRoute>
                }
            />

            <Route
                path="/admin/reports"
                element={
                    <AdminRoute>
                        <Reports />
                    </AdminRoute>
                }
            />

        </Routes>
    );
}

export default App;
