import React from "react";
import { Outlet } from "react-router";
import AuthProvider from "../context/AuthProvider";

const LoginLayout = () => {
  return (
    <div>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </div>
  );
};

export default LoginLayout;
