import axios from "axios";
import api from "./api";

export const sentOtp = async (phone) => {
  const { data } = await api.post("/auth/send", {
    phone,
  });
  return data;
};

export const verifyOtp = async (phone, otp) => {
  const { data } = await api.post("/auth/verify", {
    phone,
    otp,
    isSeller: false,
  });
  return data;
};

export const getMe = async () => {
  const { data } = await api.get("/auth/me");
  return { data };
};

export const logout = async () => {
  const data = await api.post("/auth/logout", {});
  return data;
};
