import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu } from 'antd';
import {
  DashboardOutlined,
  ApartmentOutlined,
  DeploymentUnitOutlined,
  TeamOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  UserAddOutlined,
  LogoutOutlined,
  SolutionOutlined
} from '@ant-design/icons';

import { IMAGE_BASE_URL } from "../api/axiosInstance"; // image base url correct path


const Sidebar = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  // ✅ get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user.profile);

  // ✅ role-based check
  const isHR = user?.role === "HR";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
      onClick: () => {
        navigate('/dashboard');
        toggleSidebar();
      }
    },

    // ================= HR ONLY =================
    ...(isHR ? [
      {
        key: 'designation',
        icon: <DeploymentUnitOutlined  />,
        label: 'Designation',
        children: [
          { key: 'add-designation', label: 'Add Designation', onClick: () => navigate('designation/add') },
          { key: 'edit-designation', label: 'Edit Designation', onClick: () => navigate('designation/edit') }
        ]
      },
      {
        key: 'department',
        icon: <ApartmentOutlined  />,
        label: 'Department',
        children: [
          { key: 'add-department', label: 'Add Department', onClick: () => navigate('department/add') },
          { key: 'edit-department', label: 'Edit Department', onClick: () => navigate('department/edit') }
        ]
      },
      {
        key: 'employee',
        icon: <TeamOutlined />,
        label: 'Employee Registration',
        children: [
          { key: 'add-employee', label: 'Add Employee', onClick: () => navigate('employee/add') },
          { key: 'edit-employee', label: 'Edit Employee', onClick: () => navigate('employee/edit') }
        ]
      },
      {
        key: 'attendance',
        icon: <CalendarOutlined  />,
        label: 'Attendance',
        children: [
          { key: 'add-attendance', label: 'Add Attendance', onClick: () => navigate('attendance/add') },
          { key: 'edit-attendance', label: 'Edit Attendance', onClick: () => navigate('attendance/edit') }
        ]
      },
      {
        key: 'leave-approval',
        icon: <CheckCircleOutlined  />,
        label: 'Leave Approval',
        onClick: () => navigate('leave/edit')
      },
       {
        key: 'reports',
        icon: <FileTextOutlined  />,
        label: 'Reports',
        children: [
          { key: 'attendance-report', label: 'Attendance Report', onClick: () => navigate('attendance/report') },
          // { key: 'edit-attendance', label: 'Edit Attendance', onClick: () => navigate('attendance/edit') }
        ]
      },
    ] : []),

    // ================= EMPLOYEE ONLY =================
    ...(!isHR ? [
      {
        key: 'leave-apply',
        icon: <SolutionOutlined  />,
        label: 'Apply Leave',
        onClick: () => navigate('leave/add')
      },
      {
        key: 'my-leave',
        icon: <UserAddOutlined  />,
        label: 'My Leaves',
        onClick: () => navigate('leave/myleaves')
      }
    ] : []),

    {
      key: 'logout',
      icon: <LogoutOutlined  />,
      label: 'Logout',
      onClick: handleLogout
    }
  ];

  

  return (
  <div className="h-full flex flex-col  text-white shadow-2xl sidebar">

    {/* 🔷 Logo Section */}
    {/* <div className="p-4 flex flex-col items-center border-b border-slate-700">
      <img
        src="https://www.comtranse.in/assets2/img/logo.png"
        alt="logo"
        className="w-85 mb-2 my-2"
      />
      <p className="text-xs text-slate-400 tracking-wider"> </p>
    </div> */}


    {/* 🔷 User Profile Section */}
<div className="p-4 flex flex-col items-center border-b ">

  <img
    src={
      user?.profile
        ? `${IMAGE_BASE_URL}/${user.profile}`
        : "https://ui-avatars.com/api/?name=" + user?.name
    }
    alt="profile"
    className="w-20 h-20 rounded-full object-cover border-2 border-slate-600 shadow-md"
  />

  <h3 className="mt-2 text-sm font-semibold text-black">
    {user?.name}
  </h3>

    <p className="text-xs text-slate-400 tracking-wide">
      {user?.role}
    </p>
</div>


    {/* 🔷 Menu */}
    <div className="flex-1 overflow-y-auto px-0 py-3">
      <Menu
        mode="inline"
        theme="dark"
        items={menuItems}
        style={{
          background: "transparent",
          borderRight: "none",
          fontSize: "14px"
        }}
      />
    </div>

    {/* 🔷 Footer */}
    <div className="p-3 border-t  text-center text-xs text-slate-400">
      © {new Date().getFullYear()} employee managment System
    </div>
  </div>
);

};

export default Sidebar;
