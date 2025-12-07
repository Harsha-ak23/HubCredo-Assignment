import { create } from "zustand";

const authStore = create((set) => {
  const storedToken = localStorage.getItem("token");
  return {
    token: storedToken,
    user: {},

    setAuth: (token, user) => {
      localStorage.setItem("token", token);
      set({ token, user });
    },
    setUser: (user) => {
      set({ user: user });
    },
    updateUser: (updatedUser) => {
      set({ user: updatedUser });
    },
    logout: () => {
      localStorage.removeItem("token");
      set({ token: null });
    },
  };
});

export default authStore;
