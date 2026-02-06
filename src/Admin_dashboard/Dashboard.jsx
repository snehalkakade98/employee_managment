import React, { useState, useEffect } from "react";
import { getEmployeesCount, getActiveEmployeesCount } from "../api/employeeApi";
import { getDepartmentsCount } from "../api/departmentApi";
import {
  TeamOutlined,
  UserOutlined,
  ApartmentOutlined
} from "@ant-design/icons";

const Dashboard = () => {
  const [totalEmp, setTotalEmp] = useState(0);
  const [activeEmp, setActiveEmp] = useState(0);
  const [departments, setDepartments] = useState(0);

  useEffect(() => {
    getEmployeesCount().then(res => setTotalEmp(res.data.count));
    getActiveEmployeesCount().then(res => setActiveEmp(res.data.count));
    getDepartmentsCount().then(res => setDepartments(res.data.count));
  }, []);

  const Card = ({ title, count, icon, bg }) => (
    <div
      className={`flex items-center justify-between p-4 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 ${bg}`}
    >
      <div className="text-white">
        <p className="text-sm opacity-90">{title}</p>
        <h3 className="text-3xl font-bold mt-1">{count}</h3>
      </div>

      <div className="text-white text-5xl opacity-80">
        {icon}
      </div>
    </div>
  );

  return (
    <div className="p-6  min-h-screen  dashbody">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Welcome back 👋</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Total Employees"
          count={totalEmp}
          icon={<TeamOutlined />}
          bg="bg-gradient-to-r from-blue-500 to-blue-700"
        />

        <Card
          title="Active Employees"
          count={activeEmp}
          icon={<UserOutlined />}
          bg="bg-gradient-to-r from-green-500 to-green-700"
        />

        <Card
          title="Departments"
          count={departments}
          icon={<ApartmentOutlined />}
          bg="bg-gradient-to-r from-yellow-500 to-orange-600"
        />
      </div>
    </div>
  );
};

export default Dashboard;
