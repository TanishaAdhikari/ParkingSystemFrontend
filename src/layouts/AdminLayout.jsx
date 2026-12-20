import AdminSidebar from "../components/admin/AdminSidebar";

function AdminLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-gray-950 text-white">

            <AdminSidebar />

            <main className="flex-1 min-w-0 p-8 bg-gray-950">
                {children}
            </main>

        </div>
    );
}

export default AdminLayout;