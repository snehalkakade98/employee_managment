import React from "react";
import { Form, Input, Button, Card, Row, Col, Typography, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import bgImage from "./assets/loginbg.png";
import { loginApi } from "./api/authApi";

const { Title, Text } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    console.log("Form Values:", values);

    
    try {
      const res = await loginApi(values); 
    

      if (res.data.status === true) {
        // ✅ store token & user
        localStorage.setItem("token", res.data.token);
        // localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...res.data.user,
            role: res.data.role
          })
        );
        localStorage.setItem("role", res.data.role);

        message.success("Login successful");
     
        navigate("/dashboard");
      } else {
        message.error("Invalid credentials");
      }
    } 
    catch (error) {
      message.error("Login failed");
      console.error(error);
    }
  };

  return (
     <div
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
        <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
        <Col xs={22} sm={16} md={10} lg={8} xl={6}>
           <Card
            bordered={false}
            style={{
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
              borderRadius: "10px",
            }}
          >

            <Title  className='mb-4'  level={4} style={{ textAlign: "center" ,fontFamily:'Poppins'  }}>
              Employee Management
            </Title>

            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true }]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>

              <Button type="primary" htmlType="submit" block>
                Login
              </Button>
            </Form>

            <Text type="secondary" style={{ display: "block", textAlign: "center", marginTop: 10 }}>
              © 2026 Employee Management
            </Text>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
