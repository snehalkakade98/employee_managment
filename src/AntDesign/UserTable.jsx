import React, { useEffect, useState } from "react";
import { Table, Tag,Button } from "antd";
import { Link } from "react-router-dom";
import axios from "axios";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";



const UserTable = () => {


  
const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Action',
    dataIndex: 'Action',
    key: 'Action',
    render: (_, record) => (
      <div className="flex gap-3">
         <Link to={`/ant_designForm/${record.id}`}>
        <Button type="link">
          <EditOutlined />
        </Button>
      </Link>
        <Button type="link" danger onClick={() => handleDelete(record.id)}>
          <DeleteOutlined />
        </Button>
      </div>
    ),
  },
  // tags last column tags in tags arry datat to show use render method(object inside array)
  // {
  //   title: 'Tags',
  //   dataIndex: 'tags',
  //   key: 'tags',
  //   render: (tags) => (
  //     <>
  //       {tags.map((tag) => (
  //         <Tag color="blue" key={tag}>
  //           {tag.toUpperCase()}
  //         </Tag>
  //       ))}
  //     </>
  //   ),
  // },
];


  const[data,setdata]=useState([]);

  useEffect(()=>{
    
      userData();
  },[])


   const userData = ()=>{
         axios.get("http://localhost:3000/users")
      .then((res)=>{ 
         setdata(res.data);

      })
      .catch((err)=>{ console.log(err)})
      }


      //delete data
const handleDelete = (id)=>{

  axios.delete("http://localhost:3000/users/"+id)
  .then((res)=>{
    console.log(res.data)
    alert("data deleted");
      userData();

  })
  .catch((err)=>console.log(err))
}

  return (
    <>

   <div className="p-4">
  
   <div className="flex justify-end mb-4">
    <Button type="primary" href="/ant_designForm" className="no-underline" target="_blank">
      Add New
    </Button>
  </div>
    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="id"
    />
    </div>
    </>

  );
};

export default UserTable;
