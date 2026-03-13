import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";


export default function Register() {


  const { setUser, register } = useContext(AuthContext)
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");


  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const res = await register(name, email, password, role);
    if (res.user) {
    
      toast.success(' Register successfully');
      navigate("/login");
    } else {
      setError(res.message || "Registration failed ❌");
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 mt-20">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo / Title */}
        <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
          Create <span className="text-blue-500">Account</span>
        </h1>
        <p className="text-center text-gray-600 mb-5">
          Join our platform and start your learning journey today.
        </p>
        {/* Login Link */}
        <p className="mb-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 font-medium hover:underline">
            Login
          </Link>
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleRegister}>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={name}
              // onChange={handleChange}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              // onChange={handleChange}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={password}
              // onChange={handleChange}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Role Selection */}
          <div>
            <select
              name="role"
              value={role}
              // onChange={handleChange}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>

          </div>
          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="rounded text-blue-500" />
            <span className="text-gray-600">
              I agree to the{" "}
              <a href="#" className="text-blue-500 hover:underline">
                Terms & Conditions
              </a>
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-gray-900 font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Social Signup */}
        <div className="space-x-3 flex sm:flex-row flex-col gap-2">
          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
            <span>Sign up with Google</span>
          </button>
          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition">
            <img src="https://www.svgrepo.com/show/512317/github-142.svg" alt="GitHub" className="w-5 h-5" />
            <span>Sign up with GitHub</span>
          </button>
        </div>


      </div>
    </div>

  );
}
