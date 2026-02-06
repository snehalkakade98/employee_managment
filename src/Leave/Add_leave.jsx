import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,EditOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message,DatePicker } from "antd";
import { useNavigate, useParams } from 'react-router-dom'
import { addLeave } from "../api/leaveApi";
import { getEmployees } from "../api/employeeApi";
import moment from "moment";








const Add_leave = ()=>{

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




// insert update data



const onFinish = async (values) => {
  setLoading(true);

  try {
    const payload = {
      ...values,
      from_date: values.from_date
        ? values.from_date.format("YYYY-MM-DD")
        : null,
      to_date: values.to_date
        ? values.to_date.format("YYYY-MM-DD")
        : null,
    };

      await addLeave(payload);
      message.success("Saved successfully");
    

    form.resetFields();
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


    return(

        <>
         <div className="p-4">

 <Card
    title="Create Leave"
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
        label="Leave Type"
        name="leave_type"
        rules={[{ required: true, message: "Select leave type" }]}
      >
        <Select placeholder="Select Leave Type">
          <Select.Option value="Casual">Casual</Select.Option>
          <Select.Option value="Sick">Sick</Select.Option>
          <Select.Option value="Paid">Paid</Select.Option>
          <Select.Option value="Unpaid">Unpaid</Select.Option>
        </Select>
      </Form.Item>
    </Col>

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
              label="Total Days"
              name="total_days"
              rules={[{ required: true, message: "Please enter your name!" }]}
            >
              <Input readOnly  />
            </Form.Item>
        </Col>
        <Col xs={24} md={12} lg={12}>
      <Form.Item
        label="Reason"
        name="reason"
        rules={[{ required: true, message: "Enter reason" }]}
      >
        <Input.TextArea rows={4} placeholder="Enter leave reason" />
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
    {id ? "Update" : " Apply Leave"}
  </Button>  &nbsp;

      
            </Form.Item>

</Form>


  </Card>
     
        


    </div>
        </>
    )
}
export default Add_leave;