import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,EditOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message } from "antd";
import axios from "axios";
import { useNavigate, useParams } from 'react-router-dom'
import { getDepartmentById,addDepartment,updateDepartment } from "../api/departmentApi";





const Add_department = ()=>{

  // reset form when saved
   const [form] = Form.useForm();
     const [loading, setLoading] = useState(false);
const{id}=useParams();
const navigate= useNavigate();


useEffect(() => {
  if (id) {
    GetDepatmentById(id);
  }
}, [id]);



const GetDepatmentById = async (id) => {
  try {
    const res = await getDepartmentById(id);

    console.log(res.data);
    //  form.setFieldsValue(res.data);
    form.setFieldsValue({
      ...res.data,
      status: res.data.status === "1" ? "Active" : "Inactive",
    });
  } catch (error) {
    console.error(error);
  }
};



  const onFinish = async (values) => {
  console.log("values", values);
  setLoading(true);

  try {
    if (id) {
      // 🔄 UPDATE
      const res = await updateDepartment(id, values);
      console.log(res.data);
      
      message.success("updated successful");
      navigate("/dashboard/department/edit");


      
    } else {
      // ➕ ADD
      const res = await addDepartment(values);
      console.log(res.data);
      message.success("saved successful");
    }

    form.resetFields();

  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  } finally {
    setLoading(false);
  }
};


    return(

        <>
         <div className="p-4">

 <Card
    title="Create Department"
    style={{
      maxWidth: "100%",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      borderRadius: "8px",
    }}
  >
    
<Form
            name="basic"
            layout="vertical"
            initialValues={{
    status: "1", // ✅ Active by default
  }}
            onFinish={onFinish}
            autoComplete="off"
            form={form}
          >

     <Row gutter={[16, 16]}>
        <Col xs={24} md={12} lg={8}>
        
         <Form.Item
              label="Department Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name!" }]}
            >
              <Input />
            </Form.Item>
        </Col>
       
       
        <Col xs={24} md={12} lg={8}>
             <Form.Item
              label="Status"
              name="status"
              rules={[{ required: true, message: "Please select status!" }]}
            >
              <Select
                style={{ width: "100%" }}
                options={[
                  { value: "1", label: "Active" },
                  { value: "0", label: "Inactive" },
                ]}
              />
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
  onClick={() => navigate('/dashboard/department/edit')}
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
export default Add_department;