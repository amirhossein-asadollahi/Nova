import api from "./api";

export const searchSellers = async (query) => {
  const data = api.get("/sellers/search", {
    params: { q: query },
  });

  return data;
};
