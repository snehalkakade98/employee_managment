import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button } from "antd";
import { Link } from "react-router-dom";
import axios from "axios";
import { EditOutlined ,PlusOutlined  } from "@ant-design/icons";
import { useNavigate, useParams } from 'react-router-dom'
import { getEmployees } from "../api/employeeApi";



const Employee_list = () => {


  
const columns = [
  {
    title: 'Id',
    dataIndex: 'empId',
    key: 'empId',
  },
  {
    title: 'Name',
    dataIndex: 'empName',
    key: 'empName',
  },
  {
    title: 'mobileNo',
    dataIndex: 'mobileNo',
    key: 'mobileNo',
  },
  {
  title: 'gender',
  dataIndex: 'gender',
  key: 'gender',
  render: (status) => (
    status == 'Male'
      ? <Tag color="blue">Male</Tag>
      : <Tag color="pink">Female</Tag>
  ),
},

  
  {
    title: 'Action',
    dataIndex: 'Action',
    key: 'Action',
    render: (_, record) => (
      <div className="flex gap-3">
         <Link to={`/dashboard/employee/add/${record.empId}`}>
        <Button type="link">
          <EditOutlined />
        </Button>
      </Link>
        
      </div>
    ),
  },
 
];


  const[data,setdatas]=useState([]);

  useEffect(()=>{
    
      EmployeeData();
  },[])
const navigate= useNavigate();

      const EmployeeData = async ()=>{
         const res = await getEmployees();
         console.log(res.data);
         setdatas(res.data)
      }



      

  return (
    <>

   <div className="p-4">

     <Card
    title="Employee Details"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >


<div className="flex justify-end mb-4">
    <Button
  type="primary"
 
  onClick={() => navigate('/dashboard/employee/add')}
>
  Add new <PlusOutlined  />
</Button>
  </div>
    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="empId"
    />


  </Card>
  
   
    </div>
    </>

  );
};

export default Employee_list;
