import api from "./api";

export const getParkingSlots = () => {
  return api.get("/parking/slots");
};
export const reserveParking = (data) => {

    return api.post(
        "/reservation/reserve",data
    );

};
export const getCurrentParking = () => {

    return api.get("/parking/current");

};
export const getParkingHistory = () => {

    return api.get("/parking/history");

};