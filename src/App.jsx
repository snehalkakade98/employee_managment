import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import '@ant-design/v5-patch-for-react-19';

import 'antd/dist/reset.css'; // For AntD v5 reset




import { Navigate, Route, Routes } from "react-router-dom";

// import TailwindCss from "./TailwindCss";




import Main from "./Admin_dashboard/Main";
import Dashboard from "./Admin_dashboard/Dashboard";
import CreatUser from "./AntDesign/CreatUser";
import UserTable from "./AntDesign/UserTable";
import Create_employee from "./Employee/Create_employee";
import Employee_list from "./Employee/Employee_list";
import Add_department from "./Department/Add_department";
import Edit_department from "./Department/Edit_department";
import Add_designation from "./Designation/Add_designation";
import Edit_designation from "./Designation/Edit_designation";
import Add_attendance from "./Attendance/Add_attendance";
import Edit_attendance from "./Attendance/Edit_attendance";
import Login from "./Login";

import Add_leave from "./Leave/Add_leave";
import Edit_leave from "./Leave/Edit_leave";
import Myleaves from "./Leave/Myleaves";
import AttendanceReport from "./Reports/AttendanceReport";




function App() {


 

  return (
    <>


{/* *************** admin dashboard************** */}


      <Routes>

        
      {/* 🔐 LOGIN FIRST (No Sidebar) */}
      <Route path="/" element={<Login />} />
 


{/* Layout with Sidebar + Navbar */}
  <Route path="/dashboard" element={<Main />}>
  <Route index element={<Dashboard/>} />
 
    <Route path="ant_design" element={<UserTable/>} />
    <Route path="ant_designForm" element={<CreatUser/>} />
    <Route path="ant_designForm/:id" element={<CreatUser />} />

    {/* employee form */}
    <Route path="employee/add" element={<Create_employee/>} />
    <Route path="employee/edit" element={<Employee_list/>} />
    <Route path="employee/add/:id" element={<Create_employee/>} />


    <Route path="department/add" element={<Add_department/>}  />
    <Route path="department/edit" element={<Edit_department/>} />
    <Route path="department/add/:id" element={<Add_department/>}  />


    <Route path="designation/add" element={<Add_designation/>}  />
    <Route path="designation/edit" element={<Edit_designation/>} />
    <Route path="designation/add/:id" element={<Add_designation/>}  />


    <Route path="attendance/add" element={<Add_attendance/>} />
    <Route path="attendance/edit" element={<Edit_attendance/>} />
    <Route path="attendance/add/:id" element={<Add_attendance/>} />
    <Route path="attendance/report" element={<AttendanceReport/>} />



    <Route path="leave/add" element={<Add_leave/>} />
    <Route path="leave/edit" element={<Edit_leave/>} />
    <Route path="leave/add/:id" element={<Add_leave/>} />
    <Route path="leave/myleaves" element={<Myleaves/>}/>

    
    </Route>



  <Route path="*" element={<Navigate to="/" />} />
     

      </Routes>




    </>
  );
}

export default App;
