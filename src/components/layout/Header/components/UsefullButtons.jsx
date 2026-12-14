import { Heart, LogOut, ShoppingCart, User, UserCheck } from "lucide-react";
import React, { useContext } from "react";
import Badge from "../../../ui/Badge";
import { useNavigate } from "react-router";
import Button from "../../../common/Button";
import AuthContext from "../../../../context/AuthContext";
import { toast } from "sonner";

const UsefullButtons = () => {
  const { user, isLoading, logout, refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      toast.error("مشکلی در خروج پیش آمده دوباره تلاش کنید");
    } finally {
      navigate("/login", { replace: true });
      refreshUser();
    }
  };
  return (
    <div className="flex items-center justify-center gap-4 flex-1">
      <div className="relative">
        <Badge
          value={2}
          bgColor={"bg-primary"}
          position={"absolute -top-1.5 left-5"}
        />
        <ShoppingCart
          onClick={() => navigate("/cart")}
          className="w-8 h-8 hover:text-primary cursor-pointer top-2 right-2"
        />
      </div>
      <div className="relative">
        <Badge
          value={2}
          bgColor={"bg-primary"}
          position={"absolute -top-1.5 left-5"}
        />
        <Heart
          className="w-8 h-8 hover:text-primary cursor-pointer"
          onClick={() => navigate("/wishlist")}
        />
      </div>
      {isLoading ? (
        <span>در حال بارگذاری</span>
      ) : user ? (
        <div className="flex items-center space-x-4">
          <UserCheck
            className="w-8 h-8 hover:text-primary cursor-pointer"
            onClick={() => navigate("/dashboard")}
          />
          <LogOut
            className="w-8 h-8 hover:text-red-600 cursor-pointer"
            onClick={() => handleLogout()}
          />
        </div>
      ) : (
        <User
          className="w-8 h-8 hover:text-primary cursor-pointer"
          onClick={() => navigate("/login")}
        />
      )}
    </div>
  );
};

export default UsefullButtons;
