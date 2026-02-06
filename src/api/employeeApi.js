import API from "./axiosInstance";

export const getEmployees = () => API.get("/emp");

// departmentApi.js
export const getEmployeeById = (id) => {
  return API.get(`/emp/${id}`);
};

export const addEmployee = (data) =>
  API.post("/emp", data);

export const updateEmployee = (id, data) =>
  API.post(`/emp/${id}`, data);

// employee count
export const getEmployeesCount = () => API.get("/emp/count");

// active  employee  count
export const getActiveEmployeesCount = () => API.get("/emp/active_emp_count");

