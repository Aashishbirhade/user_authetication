

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    mobileNo: "",
    dob: "",
    address: "",
    profileImage: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isMessageVisible, setIsMessageVisible] = useState(false);
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/register", user, {
        withCredentials: true,
      });
      setMessage("Registration successful! Redirecting to login...");
      setMessageType("success");
      setIsMessageVisible(true);

      // Wait for 1.5 seconds before redirecting
      setTimeout(() => {
        setIsMessageVisible(false);
        navigate("/login");
      }, 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Registration failed. Please try again."
      );
      setMessageType("error");
      setIsMessageVisible(true);
      setTimeout(() => setIsMessageVisible(false), 3000);
    }
  };

  return (
    <div className="flex py-2  items-center justify-center bg-blue-100 relative">
      {/* Blur overlay */}
      {isMessageVisible && (
        <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-10"></div>
      )}

      {/* Message Box */}
      {isMessageVisible && (
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-${
            messageType === "success" ? "green" : "red"
          }-500 text-white px-6 py-4 rounded-lg shadow-lg z-20 animate-fade-in`}
        >
          {message}
        </div>
      )}

      <div className="flex w-[90%] bg-white rounded-lg shadow-lg overflow-hidden relative">
        {/* Left Section with Image */}
        <div className="w-1/2 relative hidden md:block">
          <img
            src="g7.jpg" // Replace with your image path
            alt="Travel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0  bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-6 text-center">
            <h2 className="text-3xl font-serif font-bold">Travelista Tours</h2>
            <p className="text-lg italic font-playwrite-it-moderna animate-fade-in">
              Travel is the only purchase that enriches you in ways beyond
              material wealth
            </p>
          </div>
        </div>

        {/* Right Section with Form */}
        <div className="w-full md:w-1/2 p-8 flex bg-transparent  flex-col justify-center">
          <h2 className="text-4xl font-extrabold text-blue-600 text-center">
            Register
          </h2>
          <p className="text-center text-gray-500 mb-4 text-lg">
            Create your account
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-4 ">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="name"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Aashu "
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="aashu@gmail.com"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Mobile Number */}
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="mobileNo"
                >
                  Mobile Number
                </label>
                <input
                  type="text"
                  name="mobileNo"
                  placeholder="+1234567890"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Date of Birth */}
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="dob"
                >
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Address */}
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="address"
                >
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  placeholder="123 Main St"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Profile Image */}
              <div className="mb-6">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="profileImage"
                >
                  Profile Image
                </label>
                <input
                  type="file"
                  name="profileImage"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  accept="image/*"
                />
              </div>

              {/* Password */}
              <div className="mb-6">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="********"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Submit Button */}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Register
            </button>
          </form>

          {/* Login Link */}
          
        </div>
      </div>
    </div>
  );
};

export default Register;
