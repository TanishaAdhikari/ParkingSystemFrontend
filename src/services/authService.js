import api from "./api";

export const registerUser = (formData) => {

    return api.post(
        "/auth/register",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

};

export const loginUser = (data) => {

    return api.post("/auth/login", data);

};

export const getProfile = () => {
    return api.get("/auth/profile");
};
