import React, { useEffect, useState } from "react";
import { Card,Table, Tag,Button,message ,Popconfirm  } from "antd";
import { Link } from "react-router-dom";
import { EditOutlined ,PlusOutlined  } from "@ant-design/icons";
import { useNavigate } from 'react-router-dom'
import { getLeaves,updateLeave } from "../api/leaveApi";



const Edit_leave = () => {



const handleStatusChange = async (leaveId, status) => {
  try {
    const payload = {
      leave_status: status,
    };

    console.log("Sending payload:", payload);

    await updateLeave(leaveId, payload);

    message.success(
      status === 1 ? "Leave Approved" : "Leave Rejected"
    );

    LeaveData();
  } catch (error) {
    console.error("Update error:", error);
    message.error("Failed to update leave");
  }
};




  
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

  
 {
  title: 'Action',
  key: 'action',
  render: (_, record) => {
    // 👉 Only show buttons if Pending
    if (record.leave_status === 0 || record.leave_status === "0") {
      return (
        <div className="flex gap-2">
          <Button
            type="primary"
            size="small"
            onClick={() => handleStatusChange(record.leaveId, 1)}
          >
            Approve
          </Button>

          <Button
            danger
            size="small"
            onClick={() => handleStatusChange(record.leaveId, 2)}
          >
            Reject
          </Button>
        </div>
      );
    }

    // 👉 If already approved/rejected
    return <Tag color="default">No Action</Tag>;
  },
}

 
];


  const[data,setdata]=useState([]);

  useEffect(()=>{
    
      LeaveData();
  },[])
const navigate= useNavigate();

      const LeaveData = async ()=>{
         const res = await getLeaves();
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

export default Edit_leave;
