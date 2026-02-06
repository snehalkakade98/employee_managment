import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button } from "antd";
import { Link } from "react-router-dom";
import axios from "axios";
import { EditOutlined, DeleteOutlined ,PlusOutlined  } from "@ant-design/icons";
import { useNavigate, useParams } from 'react-router-dom'
import { getDepartments } from "../api/departmentApi";



const Edit_department = () => {


  
const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
  title: 'Status',
  dataIndex: 'status',
  key: 'status',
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
         <Link to={`/dashboard/department/add/${record.id}`}>
        <Button type="link">
          <EditOutlined />
        </Button>
      </Link>
        {/* <Button type="link" danger onClick={() => handleDelete(record.id)}>
          <DeleteOutlined />
        </Button> */}
      </div>
    ),
  },
 
];


  const[data,setdata]=useState([]);

  useEffect(()=>{
    
      userData();
  },[])
const navigate= useNavigate();

      const userData = async ()=>{
         const res = await getDepartments();
         console.log(res.data);
         setdata(res.data)
      }

  //     const userData = async () => {
  //   try {
  //     const res = await getDepartments();

  //     if (res.data.status) {
  //       setdata(res.data.data);
  //     } else {
  //       setdata([]);
  //     }
  //   } catch (error) {
  //     if (error.response?.status === 401) {
  //       localStorage.removeItem("token");
  //       navigate("/login");
  //     }
  //   }
  // };



      //delete data
// const handleDelete = (id)=>{

//   axios.delete("http://localhost:3000/users/"+id)
//   .then((res)=>{
//     console.log(res.data)
//     alert("data deleted");
//       userData();

//   })
//   .catch((err)=>console.log(err))
// }

  return (
    <>

   <div className="p-4">

     <Card
    title="Department Details"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >


<div className="flex justify-end mb-4">
    <Button
  type="primary"
 
  onClick={() => navigate('/dashboard/department/add')}
>
  Add new <PlusOutlined  />
</Button>
  </div>
    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="id"
    />


  </Card>
  
   
    </div>
    </>

  );
};

export default Edit_department;
