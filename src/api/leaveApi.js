import API from "./axiosInstance";

export const getLeaves = () => API.get("/leave");

export const getMyLeaves = () => API.get("/leave/my");


export const addLeave = (data) =>
  API.post("/leave", data);

export const updateLeave = (id, data) =>
  API.post(`/leave/${id}`, data);


