import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
  "http://localhost:5000/api/forgot-password",
  { email }
);

window.location.href =
  "/reset-password";
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Error occurred");
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-xl w-96">
        <h2 className="text-xl mb-4">Forgot Password</h2>

        {message && <p className="text-green-400">{message}</p>}
        {error && <p className="text-red-400">{error}</p>}

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-2 mt-3 text-black rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full mt-4 bg-orange-500 p-2 rounded"
        >
          Send Reset Link
        </button>
      </form>
    </div>
  );
}

export default ForgotPassword;