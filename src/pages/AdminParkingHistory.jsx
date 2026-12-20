
import AdminLayout from "../layouts/AdminLayout";
import AdminParkingHistoryTable from "../components/admin/AdminParkingHistoryTable";

function AdminParkingHistory() {
    return (
        <AdminLayout>
            <h1 className="text-4xl font-bold mb-8 text-white">
                Parking History
            </h1>

            <AdminParkingHistoryTable />
        </AdminLayout>
    );
}

export default AdminParkingHistory;
