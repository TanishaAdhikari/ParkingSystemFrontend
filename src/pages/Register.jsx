import React, { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        name: "",
        email: "",
        phone: "",
        citizenshipNumber: "",
        vehicleNumber: "",
        vehicleType: "Car",
        password: "",
        confirmPassword: ""

    });

    const [licensePhoto, setLicensePhoto] = useState(null);

    const handleChange = (e) => {

        setForm({

            ...form,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (form.password !== form.confirmPassword) {

            alert("Passwords do not match");

            return;

        }

        const data = new FormData();

        data.append("name", form.name);
        data.append("email", form.email);
        data.append("phone", form.phone);
        data.append("citizenshipNumber", form.citizenshipNumber);
        data.append("vehicleNumber", form.vehicleNumber);
        data.append("vehicleType", form.vehicleType);
        data.append("password", form.password);

        if (licensePhoto) {

            data.append("licensePhoto", licensePhoto);

        }

        try {

            await registerUser(data);

            alert("Registration Successful");

            navigate("/");

        }

        catch (error) {

            alert(error.response?.data?.message);

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-xl w-[500px] space-y-4"
            >

                <h1 className="text-3xl font-bold text-center">

                    Register

                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="citizenshipNumber"
                    placeholder="Citizenship Number"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="vehicleNumber"
                    placeholder="Vehicle Number"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <select
                    name="vehicleType"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                >

                    <option>Car</option>

                    <option>Bike</option>

                    <option>Jeep</option>

                    <option>Bus</option>

                </select>

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="w-full border p-3 rounded"
                    onChange={handleChange}
                    required
                />

                <div>

                    <label className="font-semibold">

                        Driving License Photo

                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setLicensePhoto(e.target.files[0])
                        }
                        className="w-full mt-2"
                    />

                </div>

                <button
                    className="bg-blue-600 text-white w-full py-3 rounded-lg"
                >

                    Register

                </button>
              <p className="text-center mt-6">

  Already have an account?

  <Link
    to="/"
    className="text-blue-600 font-semibold ml-2"
  >
    Login
  </Link>

</p>
            </form>

        </div>

    );

}

export default Register;