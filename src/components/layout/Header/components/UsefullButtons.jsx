import { Heart, ShoppingCart, User, UserCheck } from "lucide-react";
import React, { useContext } from "react";
import Badge from "../../../ui/Badge";
import { useNavigate } from "react-router";
import Button from "../../../common/Button";
import AuthContext from "../../../../context/AuthContext";

const UsefullButtons = () => {
  const { user, isLoading } = useContext(AuthContext);
  console.log(user, isLoading);
  const navigate = useNavigate();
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
        <UserCheck
          className="w-8 h-8 hover:text-primary cursor-pointer"
          onClick={() => navigate("/dashboard")}
        />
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
