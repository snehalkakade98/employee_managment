import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,EditOutlined } from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message } from "antd";
import axios from "axios";
import { useNavigate, useParams } from 'react-router-dom'
import { getDesignationById,addDesignation,updateDesignation } from "../api/designationApi";
import { getDepartments } from "../api/departmentApi";






const Add_designation = ()=>{

  // reset form when saved
   const [form] = Form.useForm();
     const [loading, setLoading] = useState(false);
const{id}=useParams();
const navigate= useNavigate();


// get departments dropdown

const[data,setdata]=useState([]);

  useEffect(()=>{
    
      getDepartment();
  },[])

      const getDepartment = async ()=>{
         const res = await getDepartments();
         console.log("get departments",res.data);
         setdata(res.data)
      }

//get departments

// edit data
useEffect(() => {
  if (id) {
    GetDesignationById(id);
  }
}, [id]);



const GetDesignationById = async (id) => {
  try {
    const res = await getDesignationById(id);

    console.log(res.data);
    //  form.setFieldsValue(res.data);
    form.setFieldsValue({
      ...res.data,
      designationStatus: res.data.designationStatus === "1" ? "Active" : "Inactive",
    });
  } catch (error) {
    console.error(error);
  }
};
// edit data


// insert update data
  const onFinish = async (values) => {
  console.log("values", values);
  setLoading(true);

  try {
    if (id) {
      // 🔄 UPDATE
      const res = await updateDesignation(id, values);
      console.log(res.data);
      
      message.success("updated successful");
      navigate("/dashboard/designation/edit");


      
    } else {
      // ➕ ADD
      const res = await addDesignation(values);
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
    title="Create Designation"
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
              label="Designation Name"
              name="designationName"
              rules={[{ required: true, message: "Please enter your Designation!" }]}
            >
              <Input />
            </Form.Item>
        </Col>
       
     <Col xs={24} md={12} lg={8}>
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
      options={data?.map((dept) => ({
        value: dept.id,
        label: dept.name,
      }))}
    />
  </Form.Item>
</Col>

      
        <Col xs={24} md={12} lg={8}>
             <Form.Item
  label="Status"
  name="designationStatus"
  rules={[{ required: true, message: "Please select status!" }]}
>
  <Select
    style={{ width: "100%" }}
    placeholder="Please select status"
    allowClear
  >
    <Select.Option value={1}>Active</Select.Option>
    <Select.Option value={0}>Inactive</Select.Option>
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
  onClick={() => navigate('/dashboard/designation/edit')}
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
export default Add_designation;