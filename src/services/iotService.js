
import api from "./api";

// Website simulation using the logged-in user's token
export const sensorUpdate = (sensorId, occupied) => {
    return api.post("/iot/simulate-update", {
        sensorId,
        occupied,
    });
};
