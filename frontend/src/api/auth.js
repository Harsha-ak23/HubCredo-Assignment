import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export const loginUser = async (data) => {
  const res = await axios.post(`${BASE_URL}/auth/login`, data);
  return res.data;
};

export const registerUser = async (data) => {
  const res = await axios.post(`${BASE_URL}/auth/signup`, data);
  return res.data;
};
