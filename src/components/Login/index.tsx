import { StyledLoginPage } from "./login.styled"
import type { FormProps } from "antd"
import { Form, Input, Checkbox, Button, Flex, Card, Typography, Divider } from "antd"
import { UserOutlined, KeyOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const {Title, Text} = Typography

type FieldType = {
    username? : string,
    password? : string,
    remember? : string,
}


export default function LoginPage() {
    const navigate = useNavigate();
    
    const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
        console.log('Success:', values);
    }

    const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (values) => {
        console.log("Failed:", values);
    }
    
    return (
        <StyledLoginPage>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderRadius: 8 }}>
                <Flex vertical align="center" style={{ marginBottom: 24 }}>
                    <Title level={3} style={{ margin: 0 }}>Welcome Back</Title>
                    <Text type="secondary">Please enter your details to sign in.</Text>
                </Flex>
                    <Form
                        name="login"
                        layout="vertical"
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                    >
                        <Form.Item
                            name="username"
                            rules={[{ required: true, message: 'Please input your username!' }]}
                        >
                            <Input style={{height: "50px"}} prefix={<UserOutlined style={{ color: "grey" , marginRight: 8 }} />} placeholder="Username" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password style={{height: "50px"}} prefix={<KeyOutlined style={{ color: "grey", marginRight: 8 }} />} placeholder="Password" />
                        </Form.Item>

                        <Flex justify="space-between" align="center" style={{ marginBottom: 24 }}>
                            <Form.Item name="remember" valuePropName="checked" noStyle>
                                <Checkbox>Remember me</Checkbox>
                            </Form.Item>
                            <Button 
                            type="link"
                            onClick={() => alert("Password reset link sent to your email!")}
                            style={{padding: 0}}
                            >
                            Forgot password?
                        </Button>
                        </Flex>

                        <Form.Item style={{ marginBottom: 0 }}>
                            <Button type="primary" htmlType="submit" block size="large">
                                Sign In
                            </Button>
                        </Form.Item>
                    </Form>
                    <Divider plain style={{ color: 'grey', borderColor: 'black' }}>or</Divider>
                    <Button 
                    type="default" 
                    block size="large" 
                    onClick={() => navigate("/register")}
                    >
                    Not a user? Sign up
                </Button>
            </Card>
        </StyledLoginPage>
    );
}