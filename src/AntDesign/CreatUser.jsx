import React,{useState,useEffect} from "react";
import { SmileOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately
import { Button, Row, Col, Form, Input,Select } from "antd";
import axios from "axios";
import { useNavigate, useParams } from 'react-router-dom'





const CreatUser = ()=>{

  // reset form when saved
   const [form] = Form.useForm();
     const [loading, setLoading] = useState(false);
const{id}=useParams();
const navigate= useNavigate();

if(id){


 useEffect(()=>{
  
   axios.get("http://localhost:3000/users/"+id)
   .then((res)=>{
    console.log("edit userdaata" ,res.data);
    form.setFieldsValue(res.data); // set form fields
   })
   .catch((err)=>console.log(err))
 },[])


}


  const onFinish = (values)=>{
     console.log("values",values);
     setLoading(true);

     if(id){
      axios.put("http://localhost:3000/users/"+id,values)
     .then((res)=>{
        alert("data updated");
        form.resetFields(); // ✅ Reset form here
        navigate('/ant_design')
     })
     .catch((err)=>console.log(err))

     }
     else{
        
         axios.post("http://localhost:3000/users",values)
     .then((res)=>{
      // console.log(res.data)
      setLoading(false);
          alert("data saved!")
            form.resetFields(); // ✅ Reset form here

     })
     .catch((error)=>{ console.log(error)})


     }

  
  }

    return(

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
                      
                    ]}
                              >
              <Input />
            </Form.Item>
        </Col>
        <Col xs={24} md={12} lg={8}>
        
        <Form.Item
              label="Age"
              name="age"
              // rules={[{ required: true, message: "Please enter your age!" }]}
            >
              <Input />
            </Form.Item>
        </Col>

        <Col xs={24} md={12} lg={8}>
             <Form.Item
              label="language"
              name="language"
              rules={[{ required: true, message: "Please enter your language!" }]}
            >


          <Select
                defaultValue="react"
                style={{ width: "100%" }}
                options={[
                  { value: 'react', label: 'react' },
                  { value: 'php', label: 'php' },
                  { value: 'java', label: 'java' },
                  { value: 'html', label: 'html' },
                ]}
                
              />
            </Form.Item>
           
        </Col>

     </Row>
     <br />

     <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading}>
                {id ? 'Update' :'submit'} <SmileOutlined />
              </Button> &nbsp;

                <Button type="primary" className="no-underline" danger  href="/ant_design">
                Cancel <SmileOutlined />
              </Button>
            </Form.Item>

</Form>


  
     
        


    </div>
        </>
    )
}
export default CreatUser;