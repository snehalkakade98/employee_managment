import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button } from "antd";
import { Link } from "react-router-dom";
import axios from "axios";
import { EditOutlined ,PlusOutlined  } from "@ant-design/icons";
import { useNavigate, useParams } from 'react-router-dom'
import { getAttendances } from "../api/AttendanceApi";



const Edit_attendance = () => {


  
const columns = [
  {
    title: 'Id',
    dataIndex: 'attendanceId',
    key: 'attendanceId',
  },
  {
    title: 'Employee Name',
    dataIndex: 'empName',
    key: 'empName',
  },
  {
    title: 'Attendance Date',
    dataIndex: 'attendanceDt',
    key: 'attendanceDt',
  },
  {
  title: 'Status',
  dataIndex: 'leaveStatus',
  key: 'leaveStatus',
  render: (status) => (
    status == "present"
      ? <Tag color="green">Present</Tag>
      : <Tag color="red">Absent</Tag>
  ),
},

  
  {
    title: 'Action',
    dataIndex: 'Action',
    key: 'Action',
    render: (_, record) => (
      <div className="flex gap-3">
         <Link to={`/dashboard/attendance/add/${record.attendanceId}`}>
        <Button type="link">
          <EditOutlined />
        </Button>
      </Link>
        
      </div>
    ),
  },
 
];


  const[data,setdata]=useState([]);

  useEffect(()=>{
    
      AttendancesData();
  },[])
const navigate= useNavigate();

      const AttendancesData = async ()=>{
         const res = await getAttendances();
         console.log(res.data);
         setdata(res.data)
      }



      

  return (
    <>

   <div className="p-4">

     <Card
    title="Attendance Details"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >


<div className="flex justify-end mb-4">
    <Button
  type="primary"
 
  onClick={() => navigate('/dashboard/attendance/add')}
>
  Add new <PlusOutlined  />
</Button>
  </div>
    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="attendanceId"
    />


  </Card>
  
   
    </div>
    </>

  );
};

export default Edit_attendance;
