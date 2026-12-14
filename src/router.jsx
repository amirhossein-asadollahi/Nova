import { createBrowserRouter, redirect } from "react-router";
import MainLayout from "./Layouts/MainLayout";
import DashboardLayout from "./Layouts/DashboardLayout";
import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Error from "./pages/Error/Error";
import Categories from "./pages/Categories/Categories";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import OrderSuccess from "./pages/OrderSuccess/OrderSuccess";
import OrderDetail from "./pages/OrderDetail/OrderDetail";
import Orders from "./pages/Orders/Orders";
import WishList from "./pages/WishList/WishList";
import NotFound from "./pages/NotFound/NotFound";
import Dashboard from "./pages/Admin/pages/Dashboard/Dashboard";
import DashboardProducts from "./pages/Admin/pages/Products/DashboardProducts";
import AddProduct from "./pages/Admin/pages/AddProduct/AddProduct";
import DashboardOrders from "./pages/Admin/pages/Orders/DashboardOrders";
import DashboardCategories from "./pages/Admin/pages/Categories/DashboardCategories";
import Brands from "./pages/Admin/pages/Brands/Brands";
import DashboardProductAttributes from "./pages/Admin/pages/ProductAttributes/DashboardProductAttributes";
import DashboardUsers from "./pages/Admin/pages/Users/DashboardUsers";
import Coupons from "./pages/Admin/pages/Coupons/Coupons";
import DashboardComments from "./pages/Admin/pages/Comments/DashboardComments";
import Reports from "./pages/Admin/pages/Reports/Reports";
import LoginLayout from "./Layouts/LoginLayout";
import Login from "./pages/Login/Login";
import ContactUs from "./pages/ContactUs/ContactUs";
import * as AuthService from "./services/auth.service";
import { toast } from "sonner";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: Error,
    children: [
      { index: true, Component: Home },
      { path: "products", Component: Products },
      { path: "products/:id", Component: ProductDetail },
      { path: "categories", Component: Categories },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "orders", Component: Orders },
      { path: "order-success", Component: OrderSuccess },
      { path: "order-detail", Component: OrderDetail },
      { path: "wishlist", Component: WishList },
      { path: "contact-us", Component: ContactUs },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "dashboard",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        loader: async () => {
          try {
            const { data } = await AuthService.getMe();
            if (!data.data.user.roles.includes("ADMIN")) {
              return redirect("/error");
            }
            return data.user;
          } catch (err) {
            toast.error(`مشکلی در ورود پیش آمد${err}`);
            return redirect("/login");
          }
        },
        Component: Dashboard,
      },
      { path: "products", Component: DashboardProducts },
      { path: "add-product", Component: AddProduct },
      { path: "orders", Component: DashboardOrders },
      { path: "categories", Component: DashboardCategories },
      { path: "brands", Component: Brands },
      { path: "product-attributes", Component: DashboardProductAttributes },
      { path: "users", Component: DashboardUsers },
      { path: "coupons", Component: Coupons },
      { path: "comments", Component: DashboardComments },
      { path: "reports", Component: Reports },
    ],
  },

  {
    path: "login",
    Component: LoginLayout,
    children: [{ index: true, Component: Login }],
  },
]);
