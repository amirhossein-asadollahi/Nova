import axios from "axios";
import { toast } from "sonner";

const api = axios.create({
  baseURL: "https://shopino.pachim.run/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    switch (error.code) {
      case "ECONNABORTED":
        toast.error("زمان ارتباط با سرور به پایان رسید");
        break;
      case "ERR_NETWORK":
        toast.error("خطایی در ارتباط وجود دارد");
        break;
    }
    switch (error.response?.status) {
      case 401:
        toast.error("دسترسی غیرمجاز");
        break;
      case 403:
        toast.error("دسترسی غیرمجاز");
        break;
      case 500:
        toast.error("خطایی در سرور رخ داده است");
        break;
    }

    return Promise.reject(error);
  },
);

export default api;
