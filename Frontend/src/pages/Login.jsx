
import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");

  const { token, setToken, navigate, backendUrl } =
    useContext(ShopContext);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (currentState === "Sign-Up") {
        const response = await axios.post(
          backendUrl + "/api/user/register",
          { name, email, password }
        );

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);

          toast.success("Welcome to ElectroMart!");
          navigate("/");
        } else {
          toast.error(
            response.data.message || "Registration failed"
          );
        }
      } else {
        const response = await axios.post(
          backendUrl + "/api/user/login",
          { email, password }
        );

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);

          toast.success("Login successful!");
          navigate("/");
        } else {
          toast.error(response.data.message || "Login failed");
        }
      }
    } catch (error) {
      console.error(
        "Authentication error:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-gray-50">

      {/* Login Card */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8 sm:p-10 flex flex-col gap-5"
      >

        {/* Heading */}
        <div className="text-center mb-3">
          <h1 className="text-3xl font-bold text-gray-900">
            Electro<span className="text-blue-600">Mart</span>
          </h1>

          <p className="text-sm text-gray-500 mt-3">
            {currentState === "Login"
              ? "Welcome back! Login to your account."
              : "Create your ElectroMart account today."}
          </p>
        </div>

        {/* Form Title */}
        <div className="flex items-center justify-center gap-3">
          <h2 className="text-xl font-semibold text-gray-800">
            {currentState === "Login"
              ? "Login"
              : "Create Account"}
          </h2>

          <div className="h-[2px] w-10 bg-blue-600 rounded-full"></div>
        </div>

        {/* Name */}
        {currentState === "Sign-Up" && (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            placeholder="Full Name"
            autoComplete="name"
            required
          />
        )}

        {/* Email */}
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          placeholder="Email Address"
          autoComplete="email"
          required
        />

        {/* Password */}
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          placeholder="Password"
          autoComplete={
            currentState === "Login"
              ? "current-password"
              : "new-password"
          }
          required
        />

        {/* Options */}
        <div className="flex justify-end text-sm">
          <p className="text-gray-500 cursor-pointer hover:text-blue-600">
            Forgot your password?
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300"
        >
          {currentState === "Login"
            ? "Login to Account"
            : "Create Account"}
        </button>

        {/* Switch Login / Signup */}
        <p className="text-center text-sm text-gray-600">
          {currentState === "Login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={() =>
              setCurrentState(
                currentState === "Login" ? "Sign-Up" : "Login"
              )
            }
            className="ml-2 text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            {currentState === "Login"
              ? "Sign Up"
              : "Login"}
          </span>
        </p>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-2">
          Shop smarter with ElectroMart.
        </p>

      </form>
    </div>
  );
};

export default Login;

