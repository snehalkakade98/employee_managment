import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,FileExcelOutlined, FilePdfOutlined ,EditOutlined} from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message,DatePicker,Table,Tag } from "antd";
import { useNavigate, useParams,Link } from 'react-router-dom'
import { addLeave } from "../api/leaveApi";
import { getEmployees } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";
import { getDesignations } from "../api/designationApi";
import { AttendanceReports } from "../api/AttendanceApi";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";





const AttendanceReport = ()=>{



// get departments dropdown

const[deptdata,setdeptdata]=useState([]);


  useEffect(()=>{
    
      getDepartment();
  },[])

      const getDepartment = async ()=>{
         const res = await getDepartments();
         console.log("get departments",res.data);
         setdeptdata(res.data)
      }

    

//get departments



const exportExcel = () => {
  if (reportdata.length === 0) {
    message.info("No data to export");
    return;
  }

  // Convert JSON to worksheet
  const worksheet = XLSX.utils.json_to_sheet(reportdata.map(item => ({
    ID: item.attendanceId,
    Employee: item.empName,
    Department: item.name,
    Date: item.attendanceDt,
    Status: item.leaveStatus
  })));

  // Create workbook and append worksheet
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance Report");

  // Write workbook and save
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const data = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(data, `Attendance_Report_${new Date().toISOString().slice(0,10)}.xlsx`);
};


const exportPDF = () => {
  if (reportdata.length === 0) {
    message.info("No data to export");
    return;
  }

  const doc = new jsPDF();

  const tableColumn = ["ID", "Employee", "Department", "Date", "Status"];
  const tableRows = reportdata.map(item => [
    item.attendanceId,
    item.empName,
    item.departmentName,
    item.attendanceDt,
    item.leaveStatus
  ]);

  // ✅ THIS is the fix
  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 20,
  });

  doc.text("Attendance Report", 14, 15);
  doc.save(`Attendance_Report_${new Date().toISOString().slice(0,10)}.pdf`);
};



  // reset form when saved
   const [form] = Form.useForm();
     const [loading, setLoading] = useState(false);
const{id}=useParams();
const navigate= useNavigate();


// get employee dropdown

const[data,setdata]=useState([]);

  useEffect(()=>{
    
      getEmployee();
  },[])

      const getEmployee = async ()=>{
         const res = await getEmployees();
         console.log("get employee",res.data);
         setdata(res.data)
      }

//get employee


  const[reportdata,setreportdata]=useState([]);


// insert update data



const onFinish = async (values) => {
  setLoading(true);

  try {
    const payload = {
      from_date: values.from_date
        ? values.from_date.format("YYYY-MM-DD")
        : null,
      to_date: values.to_date
        ? values.to_date.format("YYYY-MM-DD")
        : null,
      fkemployeeId: values.fkemployeeId || null,
      fkdepartmentId: values.fkdepartmentId || null,
      leaveStatus: values.leaveStatus || null,
    };

    const res = await AttendanceReports(payload);

    if (res.data.status) {
      setreportdata(res.data.report); // set table data
      message.success(
        `Total Present: ${res.data.total_present}, Total Absent: ${res.data.total_absent}`
      );
    } else {
      setreportdata([]);
      message.info("No records found");
    }
  } catch (error) {
    console.error(error);
    message.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};




const onDateChange = () => {
  const from = form.getFieldValue("from_date");
  const to = form.getFieldValue("to_date");

  if (from && to) {
    const days = to.diff(from, "days") + 1;
    form.setFieldsValue({ total_days: days });
  }
};


// get table data
  
const columns = [
  {
    title: "Sr No",
    key: "index",
    render: (text, record, index) => index + 1,
  },
  // { title: "ID", dataIndex: "attendanceId", key: "attendanceId" },
  { title: "Employee", dataIndex: "empName", key: "empName" },
  { title: "Department", dataIndex: "departmentName", key: "departmentName" },
  { title: "Date", dataIndex: "attendanceDt", key: "attendanceDt" },
  { 
    title: "Status", 
    dataIndex: "leaveStatus", 
    key: "leaveStatus",
    render: (status) =>
      status && status.toLowerCase() === "present" ? (
        <Tag color="green">Present</Tag>
      ) : (
        <Tag color="red">{status || "N/A"}</Tag>
      ),
  },
];





 




    return(

        <>
         <div className="p-4">

 <Card
    title="Search Attendance"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >
    
<Form
            name="basic"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            form={form}
          >

     <Row gutter={[16, 16]}>
        
        <Col xs={24} md={12} lg={4}>
  <Form.Item
    label="From Date"
    name="from_date"
    rules={[{ required: true, message: "Please select From Date!" }]}
  >
   <DatePicker onChange={onDateChange}
  style={{ width: "100%" }}
  format="YYYY-MM-DD"
/>
  </Form.Item>
</Col>
      
      <Col xs={24} md={12} lg={4}>
  <Form.Item
    label="To Date"
    name="to_date"
    rules={[{ required: true, message: "Please select To Date!" }]}
  >
   <DatePicker onChange={onDateChange}
  style={{ width: "100%" }}
  format="YYYY-MM-DD"
/>
  </Form.Item>
</Col>
       
     <Col xs={24} md={12} lg={8}>
  <Form.Item
    label="Employee"
    name="fkemployeeId"
    rules={[
      { required: true, message: "Please select Employee!" },
    ]}
  >
    <Select
      style={{ width: "100%" }}
      placeholder="Please select Employee"
      allowClear
      options={data?.map((emp) => ({
        value: emp.empId,
        label: emp.empName,
      }))}
    />
  </Form.Item>
</Col>

 <Col xs={24} md={12} lg={6}>
  <Form.Item
    label="Department"
    name="fkdepartmentId"
    rules={[
      { required: true, message: "Please select Department!" },
    ]}
  >
    <Select
      style={{ width: "100%" }}
      placeholder="Please select Department"
      allowClear
      options={deptdata?.map((dept) => ({
        value: dept.id,
        label: dept.name,
      }))}
    />
  </Form.Item>
</Col>


 <Col xs={24} md={12} lg={8}>
             <Form.Item
  label="Status"
  name="leaveStatus"
  rules={[{ required: true, message: "Please select status!" }]}
>
  <Select
    style={{ width: "100%" }}
    placeholder="Please select status"
    allowClear
  >
    <Select.Option value="present">present</Select.Option>
    <Select.Option value="Absent">Absent</Select.Option>
    {/* <Select.Option value="Leave">Leave</Select.Option> */}

  </Select>
</Form.Item>


           
        </Col>
  
       
     </Row>
     <br />

     <Form.Item>
             <Button
    type="primary"
    htmlType="submit"
    loading={loading}
    icon={<SaveOutlined />}
  >
    {"Search"}
  </Button>  &nbsp;

  <Button
  type="primary"
  danger
  onClick={() => {
    form.resetFields();
    setreportdata([]); // clear table
  }}
>
  Reset <CloseOutlined />
</Button>
 &nbsp;

 <Button
  type="primary"
  style={{ backgroundColor: "#52c41a" }}
  icon={<FileExcelOutlined />}
  onClick={exportExcel}
>
  Export Excel
</Button>
 &nbsp;

<Button
  type="primary"
  style={{ backgroundColor: "#f5222d" }}
  icon={<FilePdfOutlined />}
  onClick={exportPDF}
>
  Export PDF
</Button>

 &nbsp;
      
            </Form.Item>

</Form>



<div className="flex justify-end mb-4">
   
  </div>
    
   <Table
  dataSource={reportdata}
  columns={columns}
  bordered
  pagination={{ pageSize: 10 }}
  rowKey="attendanceId"
/>










  </Card>
     
        


    </div>
        </>
    )
}
export default AttendanceReport;