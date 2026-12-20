import React from "react";
import ParkingHistory from "../components/dashboard/ParkingHistory";
import DashboardLayout from "../layouts/DashboardLayout";

function ParkingHistoryPage() {
    return (
        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-8">

                Parking History

            </h1>

            <ParkingHistory />

        </DashboardLayout>

    );
}

export default ParkingHistoryPage;