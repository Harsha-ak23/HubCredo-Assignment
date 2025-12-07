import { useNavigate } from "react-router-dom";
import authStore from "../store/authStore";
import { loginUser } from "../api/auth";
import { Link } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const setAuth = authStore((s) => s.setAuth);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const res = await loginUser(formData);

      setAuth(res.token, res.user);
      navigate("/");
    } catch (err) {
      const axiosErr = err;
      alert(axiosErr.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-8">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-white">Login</h2>

        <p className="mt-4 text-gray-100">
          Don't have an account?{" "}
          <Link to="/signup" className="text-red-400 text-lg">
            Sign Up
          </Link>
        </p>

        <form className="mt-5 space-y-6" onSubmit={handleSubmit}>
          {/* Email Input */}
          <input
            value={formData.email}
            name="email"
            placeholder="Email"
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            required
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          {/* Password Input */}
          <input
            value={formData.password}
            placeholder="Password"
            type="password"
            name="password"
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            required
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          {/* Submit Button */}
          <button
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
            disabled={submitting}
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
