import React, { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { toast } from "sonner";
import * as AuthService from "../services/auth.service";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const initAuth = async () => {
    try {
      setIsLoading(true);
      const { data } = await AuthService.getMe();
      setUser(data.data.user);
    } catch (err) {
      toast.error(`مشکلی در ورود پیش آمد${err}`);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    initAuth();
  }, []);
  const logout = async () => {
    try {
      setIsLoading(true);
      await AuthService.logout();
    } catch (err) {
      toast.error(`مشکلی در خروج پیش آمد${err}`);
    } finally {
      setUser(null);
      setIsLoading(false);
    }
  };

  const refreshUser = async () => {
    initAuth();
  };

  const values = { user, isLoading, refreshUser, logout };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
