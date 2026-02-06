import API from "./axiosInstance";

export const getAttendances = () => API.get("/attendance");

// departmentApi.js
export const getAttendanceById = (id) => {
  return API.get(`/attendance/${id}`);
};

export const addAttendance = (data) =>
  API.post("/attendance", data);

export const updateAttendance = (id, data) =>
  API.post(`/attendance/${id}`, data);



export const AttendanceReports = (data) =>
  API.post("/attendance/report", data);
