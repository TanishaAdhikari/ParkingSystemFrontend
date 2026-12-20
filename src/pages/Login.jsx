import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';

 //useState ley chai email or pw jasto value store garcha

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e) => {
  e.preventDefault(); //everytime refresh garirakhna parne jhanjhat hataucha

  try {
    setLoading(true);

    const response = await loginUser({
      email,
      password,
    });

    console.log(response.data);

    sessionStorage.setItem("token", response.data.token);
    sessionStorage.setItem(
   "role",
   response.data.role
);

sessionStorage.setItem(
   "name",
   response.data.name
);

    alert("Login Successful!");

    if(response.data.role === "Admin"){

   navigate("/admin");

}else{

   navigate("/dashboard");

}

  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-96">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          🚗 Smart Parking
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Welcome Back
        </p>

        <form onSubmit ={handleLogin}className="mt-6">

          <div className="mb-4">
            <label>Email</label>

            <input
               type="email"
               placeholder="Enter Email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
/>
          </div>

          <div className="mb-6">

            <label>Password</label>

            <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg p-2 mt-1"
/>

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-blue-600 font-semibold ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;
