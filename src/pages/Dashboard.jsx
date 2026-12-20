import React from 'react'

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sensorUpdate } from "../services/iotService";
import { getParkingSlots, reserveParking } from "../services/parkingService";
import ParkingGrid from "../components/user/ParkingGrid";
import CurrentParking from '../components/user/CurrentParking';
import SummarySection from '../components/dashboard/SummarySection';
import ReserveModal from "../components/user/ReserveModal";
import ParkingHistory from '../components/dashboard/ParkingHistory';
//import UserSidebar from '../components/user/UserSidebar';
import UserLayout from '../layouts/UserLayout';
//import DashboardLayout from '../layouts/DashboardLayout';
import { getProfile } from "../services/authService";
function Dashboard() {

  const navigate = useNavigate();

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [profile, setProfile] = useState(null);
  const logout = () => {

    sessionStorage.removeItem("token");

    navigate("/");

  };

  useEffect(() => {

    fetchSlots();
    fetchProfile();

  }, []);

  const fetchSlots = async () => {

    try {

      const response = await getParkingSlots();

      setSlots(response.data);

    } catch (error) {

      console.log(error);

    }

  };
  const fetchProfile = async () => {
    try {
        const response = await getProfile();
        setProfile(response.data);
    } catch (error) {
        console.log("Profile loading failed:", error);
    }
};
const handleReserve = async (data) => {

    try {
         console.log("Sending",data);
        await reserveParking(data);

        alert("Slot Reserved Successfully!");
        setShowModal(false);
        fetchSlots();

    } catch (error) {

        alert(error.response?.data?.message|| "Reservation Failed");

    }

};
const openReserveModal = (slotId) => {

  setSelectedSlot(slotId);

  setShowModal(true);

};
const handleVehicleEntry = async (sensorId) => {
  try {
    await sensorUpdate(sensorId, true);

    alert("Vehicle Entered");

    fetchSlots();

  } catch (error) {

    alert(error.response?.data?.message || "Vehicle Entry Failed");

  }
};

const handleVehicleExit = async (sensorId) => {
  try {

    await sensorUpdate(sensorId, false);

    alert("Vehicle Exited");

    fetchSlots();

  } catch (error) {

    alert(error.response?.data?.message || "Vehicle Exit Failed");

  }
};

return (

    <UserLayout>

        <h1 className="text-4xl font-bold mb-8">

            Dashboard

        </h1>

        <CurrentParking />

        <SummarySection slots={slots} />

        <ParkingGrid
            slots={slots}
            onReserve={openReserveModal}
            onVehicleEntry={handleVehicleEntry}
            onVehicleExit={handleVehicleExit}
        />

        {showModal && (

          <ReserveModal
            slotId={selectedSlot}
            vehicleNumber={profile?.vehicleNumber}
            vehicleType={profile?.vehicleType}
            onClose={() => setShowModal(false)}
            onReserve={handleReserve}
/>

        )}

    </UserLayout>

);
}

export default Dashboard;

/* Suppose React sends:

Authorization

Bearer eyJhbGciOiJIUzI1Ni...

The middleware:

↓

Extracts

eyJhbGc....

↓

Verifies it

↓

Reads

User ID

↓

Finds the user in MongoDB

↓

Stores it inside

req.user

Now every controller automatically knows who is logged in. */