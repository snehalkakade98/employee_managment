import API from "./axiosInstance";

export const getDesignations = () => API.get("/designation");

// departmentApi.js
export const getDesignationById = (id) => {
  return API.get(`/designation/${id}`);
};

export const addDesignation = (data) =>
  API.post("/designation", data);

export const updateDesignation = (id, data) =>
  API.post(`/designation/${id}`, data);

// export const deleteDepartment = (id) =>
//   API.delete(`/department/${id}`);
