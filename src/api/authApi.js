import axios from "axios";
import API from "./axiosInstance";



export const loginApi = (data) => {
  return API.post("/login", data);
};
