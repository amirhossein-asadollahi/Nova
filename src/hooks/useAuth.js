import { useContext, useState } from "react";
import { Await, useNavigate } from "react-router";
import { validate } from "../validators";
import { sendOtpSchema, verifyOtpSchema } from "../validators/auth";
import * as authService from "../services/auth.service";
import { toast } from "sonner";
import { useCountDown } from "./useCountDown";
import AuthContext from "../context/AuthContext";

export const useAuth = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isSentOtp, setSentOtp] = useState(false);
  const { getFormattedTime, isExpire, restart } = useCountDown(120);
  const { refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
  };
  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };

  const sendOtp = async () => {
    if (!validate(sendOtpSchema, { phone })) return;
    await authService.sentOtp(phone);
    setSentOtp(true);
    restart();
  };

  const resendOtp = async () => {
    await authService.sentOtp(phone);
    toast.success("کد جدید ارسال شد");
    restart();
  };
  const verifyOtpCode = async () => {
    if (!validate(verifyOtpSchema, { phone, otp })) return;
    const data = await authService.verifyOtp(phone, otp);
    console.log(data);
    return data;
  };

  const login = async () => {
    const data = await verifyOtpCode();
    if (!data) return;
    toast.success("با موفقیت وارد شدید");
    navigate("/");
    await refreshUser();
  };

  const handleSubmit = async (e) => {
    try {
      if (isSentOtp) {
        await login();
      } else {
        await sendOtp();
      }
    } catch (err) {
      console.error(err);
    }
  };
  return {
    phone,
    otp,
    isSentOtp,
    isExpire,
    getFormattedTime,
    resendOtp,
    handlePhoneChange,
    handleOtpChange,
    handleSubmit,
  };
};
