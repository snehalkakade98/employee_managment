import axios from "axios";

// image base url
// export const IMAGE_BASE_URL = "http://localhost/employee_managment";
export const IMAGE_BASE_URL = "https://www.empmanagmentapi.trnfitnessstudio.com";


const API = axios.create({
  // baseURL: "http://localhost/employee_managment/api",
  baseURL: "https://www.empmanagmentapi.trnfitnessstudio.com/api",


  // when u add headers ur image not saved or updated so comment it
  // headers: {
  //   "Content-Type": "application/json",
  // },
});


// 🔐 Attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    // config.headers.Authorization = `Bearer ${token}`;
    config.headers.Authorization = token;

  }
  return config;
});

export default API;
