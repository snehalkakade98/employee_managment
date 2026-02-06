import API from "./axiosInstance";

export const getDepartments = () => API.get("/department");

// departmentApi.js
export const getDepartmentById = (id) => {
  return API.get(`/department/${id}`);
};

export const addDepartment = (data) =>
  API.post("/department", data);

export const updateDepartment = (id, data) =>
  API.post(`/department/${id}`, data);

export const deleteDepartment = (id) =>
  API.delete(`/department/${id}`);

// count
export const getDepartmentsCount = () => API.get("/department/count");
