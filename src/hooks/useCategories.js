import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getAllCategories } from "../services/category.service";

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllCategories();
        setCategories(response?.data?.data?.categories);
      } catch (err) {
        toast.error(`خطایی در هنگام دریافت دسته بندی ها رخ داده : ${err}`);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return { categories, isLoading };
};

export default useCategories;
