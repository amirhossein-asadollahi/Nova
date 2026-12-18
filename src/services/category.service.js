import axios from "axios";
import api from "./api";

export const getAllCategories = async () => {
  const data = axios.get("https://shopino.pachim.run/v1/category/");

  return data;
};
