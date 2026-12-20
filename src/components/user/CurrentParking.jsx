import React, { useEffect, useState } from "react";
import { getCurrentParking } from "../../services/parkingService";
import ActiveParkingCard from "../dashboard/ActiveParkingCard";

function CurrentParking() {

    const [sessions, setSessions] = useState([]);

    useEffect(() => {

        fetchCurrentParking();

        const interval = setInterval(() => {

            fetchCurrentParking();

        }, 5000);

        return () => clearInterval(interval);

    }, []);

    const fetchCurrentParking = async () => {

        try {

            const response = await getCurrentParking();

            setSessions(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (sessions.length === 0) {

        return (

            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 text-center">

                <h2 className="text-3xl font-bold mb-4">

                    🚗 Active Parking Sessions

                </h2>

                <p className="text-gray-500 text-lg">

                    No Active Parking Session

                </p>

            </div>

        );

    }

    return (

        <div className="mb-8">

            <h2 className="text-3xl font-bold mb-6">

                🚗 Active Parking Sessions

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {sessions.map((session) => (

                    <ActiveParkingCard
                        key={session._id}
                        session={session}
                    />

                ))}

            </div>

        </div>

    );

}

export default CurrentParking;