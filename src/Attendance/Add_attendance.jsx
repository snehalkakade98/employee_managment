import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,EditOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message,DatePicker } from "antd";
import { useNavigate, useParams } from 'react-router-dom'
import { getAttendanceById,addAttendance,updateAttendance } from "../api/AttendanceApi";
import { getEmployees } from "../api/employeeApi";
import moment from "moment";








const Add_attendance = ()=>{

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

// edit data
useEffect(() => {
  if (id) {
    getAttendancesById(id);
  }
}, [id]);



const getAttendancesById = async (id) => {
  try {
    const res = await getAttendanceById(id);
    console.log(res.data);

    const attendanceDt =
      res.data.attendanceDt && res.data.attendanceDt !== "0000-00-00"
        ? moment(res.data.attendanceDt, "YYYY-MM-DD")
        : null;

    form.setFieldsValue({
      ...res.data,
      attendanceDt,
    });
  } catch (error) {
    console.error(error);
  }
};

// edit data


// insert update data



const onFinish = async (values) => {
  setLoading(true);

  try {
    const payload = {
      ...values,
      attendanceDt: values.attendanceDt
        ? values.attendanceDt.format("YYYY-MM-DD")
        : null,
    };

    if (id) {
      await updateAttendance(id, payload);
      message.success("Updated successfully");
      navigate("/dashboard/attendance/edit");
    } else {
      await addAttendance(payload);
      message.success("Saved successfully");
    }

    form.resetFields();
  } catch (error) {
    console.error(error);
    message.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};


    return(

        <>
         <div className="p-4">

 <Card
    title="Create Attendance"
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

<Col xs={24} md={12} lg={4}>
  <Form.Item
    label="Date"
    name="attendanceDt"
    rules={[{ required: true, message: "Please select Attendance Date!" }]}
  >
   <DatePicker
  style={{ width: "100%" }}
  format="YYYY-MM-DD"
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
    icon={id ? <EditOutlined /> : <SaveOutlined />}
  >
    {id ? "Update" : "Submit"}
  </Button>  &nbsp;

          <Button
  type="primary"
  danger
  onClick={() => navigate('/dashboard/attendance/edit')}
>
  Cancel <CloseOutlined />
</Button>
            </Form.Item>

</Form>


  </Card>
     
        


    </div>
        </>
    )
}
export default Add_attendance;