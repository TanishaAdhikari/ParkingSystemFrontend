import AdminLayout from "../layouts/AdminLayout";
import UserTable from "../components/admin/UserTable";

function AdminUsers() {
    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold text-white mb-8">
                Registered Users
            </h1>

            <UserTable />
        </AdminLayout>
    );
}

export default AdminUsers;