
import { useState } from "react";

import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await API.post(
        "/auth/login",
        formData
      );
  
      localStorage.setItem(
        "token",
        response.data.token
      );
      
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );
      
      toast.success("Login successful 🚀");      
      navigate("/dashboard");  
    } catch (error) {
      console.log(error);
  
      toast.error(
        error.response?.data?.message ||
        "Login Failed ❌"
      );    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-10">
        
        {/* Heading */}
        <div className="text-center mb-10">
          
          <h1 className="text-4xl font-bold">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-3">
            Login to continue your AI interview preparation
          </p>
        </div>

        {/* Form */}
        <form
  onSubmit={handleSubmit}
  className="space-y-6"
>
          
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm text-gray-300">
              Email
            </label>

            <input
              type="email"
              name="email"
value={formData.email}
onChange={handleChange}
              placeholder="Enter your email"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition duration-300"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm text-gray-300">
              Password
            </label>

            <input
              type="password"
              name="password"
value={formData.password}
onChange={handleChange}
              placeholder="Enter your password"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition duration-300"
            />
          </div>

          {/* Button */}
          <button
            className="w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-3 rounded-xl font-semibold shadow-lg shadow-orange-500/20"
          >
            Login
          </button>

          <button
  onClick={() => {
    window.location.href =
      "http://localhost:5000/api/auth/google";
  }}
  className="w-full mt-4 border border-white/10 py-3 rounded-xl font-semibold hover:bg-white/5 transition duration-300"
>
  Continue with Google
</button>
        </form>

        {/* Bottom Text */}
        <p className="text-center text-gray-400 mt-8 text-sm">
          Don’t have an account?
          
          <span
  onClick={() => navigate("/signup")}
  className="text-orange-400 cursor-pointer ml-2 hover:text-orange-300 transition duration-300"
>
  Signup
</span>
        </p>
      </div>
    </div>
  );
};

export default Login;