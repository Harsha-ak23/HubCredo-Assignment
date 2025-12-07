import React, { useEffect, useState } from "react";
import { User, Mail, Phone, X } from "lucide-react";
import authStore from "../store/authStore";
import { updateUserApi } from "../api/user";

export default function EditUserModal({ isOpen, onClose }) {
  const user = authStore((s) => s.user);
  const updateUser = authStore((s) => s.updateUser);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    address: "",
  });

  // Load user data into form when modal opens
  useEffect(() => {
    if (isOpen && user) {
      // avoid synchronous setState error using a microtask
      Promise.resolve().then(() => {
        setFormData({
          username: user.username || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
        });
      });
    }
  }, [isOpen, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Call backend API
      const updatedUser = await updateUserApi(formData);

      // Update Zustand state
      updateUser(updatedUser);

      alert("User updated successfully!");
      onClose?.();
    } catch (error) {
      console.error(error);
      alert("Failed to update user");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-xl mx-4 animate-slideUp">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </button>

          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-center text-white">
            <h1 className="text-2xl font-bold">Edit User Details</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold">Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500"
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold">Address</label>
              <div className="relative">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-4 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:scale-[1.02] transition"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-slideUp { animation: slideUp 0.25s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
}
