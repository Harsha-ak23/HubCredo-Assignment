import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { Link } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await registerUser(formData);
      navigate("/login");
    } catch (err) {
      setSubmitting(false);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-8">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-white">SignUp</h2>
        <p className="mt-4 text-gray-100 ">
          Already have an account ?{" "}
          <Link to="/login" className="text-red-400 text-lg">
            Login
          </Link>
        </p>
        <form className="mt-5 space-y-6" onSubmit={handleSubmit}>
          <input
            name="username"
            value={formData.username}
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            placeholder="Username"
            required
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />

          <input
            name="email"
            type="email"
            value={formData.email}
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            placeholder="Email"
            required
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          <input
            name="password"
            value={formData.password}
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <input
            name="phone"
            type="phone"
            value={formData.phone}
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            placeholder="Phone"
            required
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />

          <input
            name="address"
            type="text"
            value={formData.address}
            className="w-full rounded-lg bg-gray-700 text-white px-4 py-3"
            placeholder="Address"
            required
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
          />

          <button className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold">
            {submitting ? "Creating..." : "Signup"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
