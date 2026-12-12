import axios from "axios";

export const sendContactUsMessage = async (form) => {
  return axios.post("shopino.pachim.run/api/v1/contact-us/", form);
};
