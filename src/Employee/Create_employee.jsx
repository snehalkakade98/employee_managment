import React,{useState,useEffect} from "react";
import { SaveOutlined, CloseOutlined ,EditOutlined,UploadOutlined  } from '@ant-design/icons'; // ✅ Icons are imported separately
import {Card, Button, Row, Col, Form, Input,Select,message,DatePicker,
  Radio,
  InputNumber,
  Upload } from "antd";
import { useNavigate, useParams } from 'react-router-dom'
import { getEmployeeById,addEmployee,updateEmployee } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";
import { getDesignations } from "../api/designationApi";
import moment from "moment";
import { IMAGE_BASE_URL } from "../api/axiosInstance"; // image base url correct path








const Create_employee = ()=>{

  // reset form when saved
   const [form] = Form.useForm();
     const [loading, setLoading] = useState(false);
const{id}=useParams();
const navigate= useNavigate();

//imagepreview 
const [previewImage, setPreviewImage] = useState(null);



// get departments dropdown

const[data,setdata]=useState([]);
const[designation,setdesignation]=useState([]);


  useEffect(()=>{
    
      getDepartment();
      getDesignation();
  },[])

      const getDepartment = async ()=>{
         const res = await getDepartments();
         console.log("get departments",res.data);
         setdata(res.data)
      }

       const getDesignation = async ()=>{
         const designationres = await getDesignations();
         console.log("get designation",designationres.data);
         setdesignation(designationres.data)
      }

//get departments

// edit data
useEffect(() => {
  if (id) {
    getEmployeeByIds(id);
  }
}, [id]);



// const getEmployeeByIds = async (id) => {
//   try {
//     const res = await getEmployeeById(id);

//     console.log(res.data);
//     //  form.setFieldsValue(res.data);
//     form.setFieldsValue({
//       ...res.data,
//       empStatus: res.data.empStatus === "1" ? "Active" : "Inactive",
//     });
//   } catch (error) {
//     console.error(error);
//   }
// };




const getEmployeeByIds = async (id) => {
  try {
    const res = await getEmployeeById(id);
    console.log("Employee data:", res.data);

    const data = res.data;

    // ✅ empStatus convert to number
    const empStatus = Number(data.empStatus);

    // ✅ Proper date handling (avoid Invalid date)
    const joinDt =
      data.joinDt && data.joinDt !== "0000-00-00"
        ? moment(data.joinDt, "YYYY-MM-DD")
        : null;

    const dateOfBirth =
      data.dateOfBirth && data.dateOfBirth !== "0000-00-00"
        ? moment(data.dateOfBirth, "YYYY-MM-DD")
        : null;

    // ✅ Prepare fileList for Upload (edit mode)
    const profileFileList = data.profile
      ? [
          {
            uid: "-1",
            name: `${data.empName}.jpg`,
            status: "done",
            url: `${IMAGE_BASE_URL}/${data.profile}`,
            // url: `http://localhost/employee_managment/${data.profile}`,
          },
        ]
      : [];

    // ✅ Set form values
    form.setFieldsValue({
      ...data,
      empStatus,
      joinDt,
      dateOfBirth,
      profile: profileFileList,
    });

    // ✅ Set image preview
    setPreviewImage(
      profileFileList.length > 0 ? profileFileList[0].url : null
    );

  } catch (error) {
    console.error("Error fetching employee:", error);
    message.error("Failed to fetch employee data");
  }
};


// edit data


// insert update data

// 🔹 IMAGE VALIDATION (component च्या आत)
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

const beforeUpload = (file) => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    message.error("Only JPG, JPEG, PNG images are allowed");
    return Upload.LIST_IGNORE; // ⛔ reject file
  }

  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    message.error("Image must be smaller than 2MB");
    return Upload.LIST_IGNORE;
  }

  return false; // ❌ auto upload band
};



// const onFinish = async (values) => {
//   setLoading(true);

//   try {
//     const formData = new FormData();

//     // 🔹 Normal fields + Date fields
//     Object.keys(values).forEach((key) => {
//       if (key === "joinDt" || key === "dateOfBirth") {
//         formData.append(
//           key,
//           values[key] ? values[key].format("YYYY-MM-DD") : ""
//         );
//       } 
//       else if (key !== "profile") {
//         formData.append(key, values[key]);
//       }
//     });

//     // 🔹 ONLY append profile if NEW image uploaded
//     if (
//       values.profile &&
//       values.profile.length > 0 &&
//       values.profile[0].originFileObj
//     ) {
//       formData.append(
//         "profile",
//         values.profile[0].originFileObj
//       );
//     }

//     if (id) {
//       await updateEmployee(id, formData);
//       message.success("Updated successfully");
//       navigate("/dashboard/employee/edit");
//     } else {
//       await addEmployee(formData);
//       message.success("Saved successfully");
//     }

//     form.resetFields();
//     setPreviewImage(null);

//   } catch (error) {
//     console.error(error);
//     message.error("Something went wrong");
//   } finally {
//     setLoading(false);
//   }
// };



const onFinish = async (values) => {
  setLoading(true);

  try {
    const formData = new FormData();

    // 🔹 Normal fields + Date fields
    Object.keys(values).forEach((key) => {
      if (key === "joinDt" || key === "dateOfBirth") {
        formData.append(
          key,
          values[key] ? values[key].format("YYYY-MM-DD") : ""
        );
      } else if (key !== "profile") {
        // formData.append(key, values[key]);

        const value = values[key];

         formData.append(
    key,
    value === undefined || value === null ? "" : value
  );
      }
    });

    // 🔹 ONLY if NEW image selected
    if (
      values.profile &&
      values.profile.length > 0 &&
      values.profile[0].originFileObj
    ) {
      formData.append("profile", values.profile[0].originFileObj);
    }

    if (id) {
      await updateEmployee(id, formData);
      message.success("Updated successfully");
      navigate("/dashboard/employee/edit");
    } else {
      await addEmployee(formData);
      message.success("Saved successfully");
    }

    form.resetFields();
    setPreviewImage(null);

  } catch (error) {
    console.error(error);

    // ✅ backend error message show
    const apiMessage =
      error?.response?.data?.message || "Server error, please try again";

    message.error(apiMessage);
  } finally {
    setLoading(false);
  }
};


    return(

        <>
         <div className="p-4">

 <Card
    title="Create Employee"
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
    gender: "Male",
    empStatus: 1  // 👈 default selected
  }}
            onFinish={onFinish}
            autoComplete="off"
            form={form}
          >

     <Row gutter={[16, 16]}>
        <Col xs={24} md={12} lg={8}>
        
         <Form.Item
              label="Employee Name"
              name="empName"
              rules={[{ required: true, message: "Please enter your Employee!" }]}
            >
              <Input />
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
      options={data?.map((dept) => ({
        value: dept.id,
        label: dept.name,
      }))}
    />
  </Form.Item>
</Col>

 <Col xs={24} md={12} lg={6}>
  <Form.Item
    label="Designation"
    name="fkdesignationId"
    rules={[
      { required: true, message: "Please select Designation!" },
    ]}
  >
    <Select
      style={{ width: "100%" }}
      placeholder="Please select Designation"
      allowClear
      options={designation?.map((designation) => ({
        value: designation.designationId,
        label: designation.designationName,
      }))}
    />
  </Form.Item>
</Col>

{/* Join Date */}
<Col xs={24} md={12} lg={4}>
  <Form.Item
    label="Join Date"
    name="joinDt"
    rules={[{ required: true, message: "Please select Join Date!" }]}
  >
   <DatePicker
  style={{ width: "100%" }}
  format="YYYY-MM-DD"
/>
  </Form.Item>
</Col>

{/* Email */}
<Col xs={24} md={12} lg={7}>
  <Form.Item
    label="Email"
    name="email"
    rules={[
      { required: true, message: "Please enter email!" },
      { type: "email", message: "Enter valid email!" },
    ]}
  >
    <Input placeholder="Enter email" />
  </Form.Item>
</Col>

{/* Password */}
<Col xs={24} md={12} lg={6}>
  <Form.Item
    label="Password"
    name="password"
    rules={[{ required: !id, message: "Please enter password!" }]}
  >
    <Input.Password  placeholder="Enter password" size="small"  />
  </Form.Item>
</Col>

{/* Mobile No */}
<Col xs={24} md={12} lg={4}>
  <Form.Item
    label="Mobile No"
    name="mobileNo"
    rules={[
      { required: true, message: "Please enter mobile number!" },
      { pattern: /^[6-9]\d{9}$/, message: "Enter valid mobile number!" },
    ]}
  >
    <Input maxLength={10} placeholder="Enter mobile number" />
  </Form.Item>
</Col>

{/* Gender */}
<Col xs={24} md={12} lg={7}>
  <Form.Item
    label="Gender"
    name="gender"
    rules={[{ required: true, message: "Please select gender!" }]}
  >
    <Radio.Group>
      <Radio value="Male">Male</Radio>
      <Radio value="Female">Female</Radio>
      <Radio value="Other">Other</Radio>
    </Radio.Group>
  </Form.Item>
</Col>



{/* Date of Birth */}
<Col xs={24} md={12} lg={4}>
  <Form.Item
    label="Date of Birth"
    name="dateOfBirth"
    rules={[{ required: true, message: "Please select DOB!" }]}
  >
   <DatePicker
  style={{ width: "100%" }}
  format="YYYY-MM-DD"
/>
  </Form.Item>
</Col>

{/* Employee ID */}
<Col xs={24} md={12} lg={6}>
  <Form.Item
    label="Employee ID"
    name="employeeId"
    rules={[{ required: false, message: "Please enter Employee ID!" }]}
  >
    <Input placeholder="EMP001" />
  </Form.Item>
</Col>



{/* Salary */}
<Col xs={24} md={12} lg={6}>
  <Form.Item
    label="Salary"
    name="salary"
    rules={[{ required: false, message: "Please enter salary!" }]}
  >
    <InputNumber
      style={{ width: "100%" }}
      min={0}
      placeholder="Enter salary"
    />
  </Form.Item>
</Col>

{/* Address */}
<Col xs={24} md={12} lg={8}>
  <Form.Item
    label="Address"
    name="address"
    rules={[{ required: false, message: "Please enter address!" }]}
  >
    <Input.TextArea rows={3} placeholder="Enter address" />
  </Form.Item>
</Col>



 <Col xs={24} md={12} lg={4}>
             <Form.Item
  label="Status"
  name="empStatus"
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


{/* Profile Image */}
<Col xs={24} md={12} lg={12}>
 


  {/* <Form.Item
  label="Profile Image"
  name="profile"
  valuePropName="fileList"
  getValueFromEvent={(e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  }}
>
  <Upload
    beforeUpload={() => false} // prevent auto upload
    maxCount={1}
    listType="picture"
    accept="image/*"
    onChange={({ fileList }) => {
      if (fileList.length > 0) {
        const file = fileList[0].originFileObj;
        if (file) {
          setPreviewImage(URL.createObjectURL(file)); // new upload
        } else if (fileList[0].url) {
          setPreviewImage(fileList[0].url); // existing image
        }
      } else {
        setPreviewImage(null);
      }
    }}
  >
    <Button icon={<UploadOutlined />}>Choose File</Button>
  </Upload>

 </Form.Item> */}

 <Form.Item
  label="Profile Image"
  name="profile"
  valuePropName="fileList"
  getValueFromEvent={(e) => e?.fileList}
>
  <Upload
    beforeUpload={beforeUpload}
    maxCount={1}
    listType="picture"
    accept=".jpg,.jpeg,.png"
  >
    <Button icon={<UploadOutlined />}>Choose File</Button>
  </Upload>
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
  onClick={() => navigate('/dashboard/employee/edit')}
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
export default Create_employee;