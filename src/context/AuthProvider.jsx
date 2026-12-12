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
      const response = await AuthService.getMe();
      setUser(response.data.user);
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
  const logout = () => {
    return true;
  };

  const refreshUser = async () => {
    initAuth();
  };

  const values = { user, isLoading, refreshUser };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
