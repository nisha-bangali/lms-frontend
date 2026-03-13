import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {toast} from "react-toastify"

const Login = () => {

    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const navigate = useNavigate();

  

  // Login submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const res = await login(email, password); 

    if(res){
       toast.success("Login successful");
    }

    if (res.user.role === "student") {
      navigate("/profile"); 
    }else if (res.user.role === "instructor") {
      navigate("/instructor/profile"); 
    }
     else {
      setError(res.message || "Login failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 mt-20">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 mt-10">
        {/* Logo / Title */}
        <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
         EduLearn <span className="text-blue-500">Login</span>
        </h1>
        <p className="text-center text-gray-600 mb-5">
          Welcome back! Please login to your account.
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="text-blue-500 rounded" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="/forget-password" className="text-blue-500 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-gray-100 font-semibold py-3 text-lg rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Social Login */}
        <div className="space-x-3 flex sm:flex-row flex-col gap-2">
          <button className="w-full flex items-center cursor-pointer justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            <span>Login with Google</span>
          </button>
          <button className="w-full flex items-center justify-center gap-2 border cursor-pointer border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition">
            <img
              src="https://www.svgrepo.com/show/512317/github-142.svg"
              alt="GitHub"
              className="w-5 h-5"
            />
            <span>Login with GitHub</span>
          </button>
        </div>

        {/* Signup Link */}
        <p className="mt-6 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
