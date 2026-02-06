import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button } from "antd";
import { Link } from "react-router-dom";
import axios from "axios";
import { EditOutlined ,PlusOutlined  } from "@ant-design/icons";
import { useNavigate, useParams } from 'react-router-dom'
import { getDesignations } from "../api/designationApi";



const Edit_designation = () => {


  
const columns = [
  {
    title: 'Id',
    dataIndex: 'designationId',
    key: 'designationId',
  },
  {
    title: 'Name',
    dataIndex: 'designationName',
    key: 'designationName',
  },
  {
    title: 'Department',
    dataIndex: 'name',
    key: 'name',
  },
  {
  title: 'Status',
  dataIndex: 'designationStatus',
  key: 'designationStatus',
  render: (status) => (
    status == 1
      ? <Tag color="green">Active</Tag>
      : <Tag color="red">Inactive</Tag>
  ),
},

  
  {
    title: 'Action',
    dataIndex: 'Action',
    key: 'Action',
    render: (_, record) => (
      <div className="flex gap-3">
         <Link to={`/dashboard/designation/add/${record.designationId}`}>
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
    
      designationData();
  },[])
const navigate= useNavigate();

      const designationData = async ()=>{
         const res = await getDesignations();
         console.log(res.data);
         setdata(res.data)
      }



      

  return (
    <>

   <div className="p-4">

     <Card
    title="Designation Details"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >


<div className="flex justify-end mb-4">
    <Button
  type="primary"
 
  onClick={() => navigate('/dashboard/designation/add')}
>
  Add new <PlusOutlined  />
</Button>
  </div>
    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="designationId"
    />


  </Card>
  
   
    </div>
    </>

  );
};

export default Edit_designation;
