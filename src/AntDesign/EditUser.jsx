import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Row, Col, Form, Input } from "antd";
import { useForm } from 'antd/es/form/Form';
import { SmileOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately



const EditUser = () => {

const{id}=useParams();
const [form] = Form.useForm(); // used to form values show in input and when click submit all field reset
const navigate= useNavigate();

 useEffect(()=>{
  
   axios.get("http://localhost:3000/users/"+id)
   .then((res)=>{
    console.log("edit userdaata" ,res.data);
    form.setFieldsValue(res.data); // set form fields
   })
   .catch((err)=>console.log(err))
 },[])



 const onFinish =(values)=>{
     console.log(values);

     axios.put("http://localhost:3000/users/"+id,values)
     .then((res)=>{
        alert("data updated");
        form.resetFields(); // ✅ Reset form here
        navigate('/ant_design')
     })
     .catch((err)=>console.log(err))
 }

  return (
    <>
     <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Ant Design Form</h2>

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
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name!" }]}
            >
              <Input />
            </Form.Item>
        </Col>
        <Col xs={24} md={12} lg={8}>
        
          <Form.Item
              label="Email"
              name="email"
              rules={[
                      { required: true, message: "Please enter your email!" },
                      { type: "email", message: "Please enter a valid email!" }
                    ]}
                              >
              <Input />
            </Form.Item>
        </Col>
        <Col xs={24} md={12} lg={8}>
        
        <Form.Item
              label="Age"
              name="age"
              rules={[{ required: true, message: "Please enter your age!" }]}
            >
              <Input />
            </Form.Item>
        </Col>

     </Row>

     <Form.Item>
              <Button type="primary" htmlType="submit">
                Update <SmileOutlined />
              </Button>

              &nbsp;
              
                              <Button type="primary" className="no-underline" danger  href="/ant_design">
                              Cancel <SmileOutlined />
                            </Button>
            </Form.Item>

</Form>


  
     
        


    </div>
    
    </>
  )
}

export default EditUser