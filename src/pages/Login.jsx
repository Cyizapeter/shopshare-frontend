import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });
   const goToForgot = () => {
  navigate("/forgot-password");
};
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        form
      );

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admindashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] px-4">

      <div className="w-full max-w-md">

        {/* CARD */}
        <div className="bg-[#0b1220] border border-[#1f2a44] shadow-2xl rounded-3xl p-8">

          {/* LOGO / BRAND */}
          <h1 className="text-3xl font-extrabold text-center text-white">
            Shop<span className="text-orange-500">Now</span>
          </h1>

          <p className="text-center text-gray-400 text-sm mt-2 mb-6">
            Login to continue shopping
          </p>

          {/* ERROR */}
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 p-2 rounded-lg text-sm mb-4 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-gray-300 text-sm">Email</label>
              <input
                type="email"
                placeholder="example@mail.com"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full mt-1 p-3 rounded-xl bg-[#111827] border border-[#2b3a5a] text-white focus:outline-none focus:border-orange-500"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-gray-300 text-sm">Password</label>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full p-3 rounded-xl bg-[#111827] border border-[#2b3a5a] text-white focus:outline-none focus:border-orange-500"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-sm text-gray-400 hover:text-orange-400"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-orange-500/20"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          {/* FOOTER LINKS */}
          <div className="flex justify-between mt-5 text-sm">
  
  <button
    type="button"
    onClick={goToForgot}
    className="text-gray-400 hover:text-orange-400"
  >
    Forgot password?
  </button>

  <Link
    to="/register"
    className="text-orange-400 hover:underline"
  >
    Create account
  </Link>

</div>
          </div>

        </div>

        {/* SMALL FOOTER */}
        <p className="text-center text-gray-500 text-xs mt-4">
          © 2026 ShopNow. All rights reserved.
        </p>

      </div>
  );
}

export default Login;