import UserLayout from "../layouts/UserLayout";
import ParkingHistory from "../components/dashboard/ParkingHistory";

function UserParkingHistory() {
    return (
        <UserLayout>

            <h1 className="text-4xl font-bold mb-8">
                My Parking History
            </h1>

            <ParkingHistory />

        </UserLayout>
    );
}

export default UserParkingHistory;