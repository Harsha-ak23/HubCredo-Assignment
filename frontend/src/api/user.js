import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getUserApi = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${BASE_URL}/user/get`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.user;
};

export const updateUserApi = async (data) => {
  const token = localStorage.getItem("token");
  const res = await axios.put(`${BASE_URL}/user/update`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.user;
};
