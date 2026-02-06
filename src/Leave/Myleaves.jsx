import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button,message ,Popconfirm  } from "antd";
import { getMyLeaves } from "../api/leaveApi";



const Myleaves = () => {

  
const columns = [
  {
    title: 'Id',
    dataIndex: 'leaveId',
    key: 'leaveId',
  },
  {
    title: 'Employee Name',
    dataIndex: 'empName',
    key: 'empName',
  },
  {
  title: 'From Date',
  dataIndex: 'from_date',
  key: 'from_date',
  render: (date) => {
    if (!date) return "-";

    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  },
},

  {
  title: 'Status',
  dataIndex: 'leave_status',
  key: 'leave_status',
  render: (status) => {
    if (status === "1" || status === 1) {
      return <Tag color="green">Approved</Tag>;
    } 
    if (status === "2" || status === 2) {
      return <Tag color="red">Rejected</Tag>;
    }
    return <Tag color="orange">Pending</Tag>; // status 0
  },
},



 
];


  const[data,setdata]=useState([]);

  useEffect(()=>{
    
      LeaveData();
  },[])


      const LeaveData = async ()=>{
         const res = await getMyLeaves();
         console.log(res.data);
         setdata(res.data)
      }
  

  return (
    <>

   <div className="p-4">

     <Card
    title="Leave Details"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >



    
    <Table
      dataSource={data}
      columns={columns}
      bordered
      pagination={true}
      rowKey="leaveId"
    />


  </Card>
  
   
    </div>
    </>

  );
};

export default Myleaves;
