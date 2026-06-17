import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ResetPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {

      const res = await axios.put(
        "http://localhost:5000/api/reset-password",
        {
          email,
          password
        }
      );

      setMessage(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 shadow-2xl rounded-3xl p-8 w-full max-w-md border border-gray-700"
      >

        {/* HEADER */}
        <div className="text-center mb-6">

          <div className="text-6xl mb-3">
            🔐
          </div>

          <h2 className="text-3xl font-bold text-white">
            Reset Password
          </h2>

          <p className="text-gray-400 mt-2">
            Create a new secure password
          </p>

        </div>

        {/* SUCCESS */}
        {message && (
          <div className="bg-green-500/20 border border-green-500 text-green-400 p-3 rounded-xl mb-4">
            {message}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 p-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        {/* EMAIL */}
        <div className="mb-4">

          <label className="text-gray-300 block mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-xl bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

        </div>

        {/* PASSWORD */}
        <div className="mb-4">

          <label className="text-gray-300 block mb-2">
            New Password
          </label>

          <input
            type="password"
            placeholder="Enter new password"
            className="w-full p-3 rounded-xl bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-6">

          <label className="text-gray-300 block mb-2">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm new password"
            className="w-full p-3 rounded-xl bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            required
          />

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 transition text-white font-bold py-3 rounded-xl shadow-lg"
        >
          Reset Password
        </button>

        {/* BACK TO LOGIN */}
        <div className="text-center mt-6">

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-orange-400 hover:text-orange-300"
          >
            Back to Login
          </button>

        </div>

      </form>

    </div>
  );
}

export default ResetPassword;