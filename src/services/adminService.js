import api from "./api";

export const getUsers = () => {
    return api.get("/admin/users");
};
export const getUser = (id) => {

    return api.get(`/admin/users/${id}`);

};
export const getAllParkingHistory = () => {
    return api.get("/admin/history");
};