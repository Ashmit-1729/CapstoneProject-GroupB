import { Flex, Steps, Card, Typography, Form, Button, Select, DatePicker, Input, Checkbox, AutoComplete } from "antd";
import { useState } from 'react';
import { StyledRegisterPage } from "./register.styled";
import {
  UserOutlined, IdcardOutlined, MailOutlined, PhoneOutlined, KeyOutlined,
  EnvironmentOutlined, PushpinOutlined, HomeOutlined,
  ProfileOutlined, PictureOutlined,
} from "@ant-design/icons";

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const { Title, Text } = Typography;
  const iconStyle = { color: "grey", marginRight: 8 };

  const onFinish = (values: any) => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    } else {
      const allFormValues = form.getFieldsValue(true);
      console.log("Final Submitted Data:", allFormValues);
    }
  };

  const handleNext = async () => {
    try {
      await form.validateFields();
      setCurrentStep(currentStep + 1);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <StyledRegisterPage>
      <Card style={{ width: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderRadius: 8 }}>
        <Flex vertical align="center" style={{ marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>Let's get signed up!</Title>
          <Text type="secondary">Please enter your details to sign up.</Text>
        </Flex>

        <Form form={form} name="register" onFinish={onFinish} layout="vertical" preserve={true}>
          <Flex vertical gap="large">
            <Flex justify="center">
              <Steps
                size="small"
                current={currentStep}
                items={[
                  { title: 'Basic Info' },
                  { title: 'Account Security' },
                  { title: 'Locality and Bio' },
                ]}
              />
            </Flex>

            {currentStep === 0 && (
              <>
                <Flex gap="middle">
                  <Form.Item name="username" rules={[{ required: true }]} style={{ flex: 1 }}>
                    <Input size="large" style={{ height: "50px" }} prefix={<UserOutlined style={iconStyle} />} placeholder="First Name" />
                  </Form.Item>
                  <Form.Item name="middle name" style={{ flex: 1 }}>
                    <Input size="large" style={{ height: "50px" }} prefix={<IdcardOutlined style={iconStyle} />} placeholder="Middle Name" />
                  </Form.Item>
                </Flex>
                <Flex gap="middle">
                  <Form.Item name="last name" rules={[{ required: true }]} style={{ flex: 1 }}>
                    <Input size="large" style={{ height: "50px" }} prefix={<UserOutlined style={iconStyle} />} placeholder="Last Name" />
                  </Form.Item>
                  <Form.Item name="user name" rules={[{ required: true }]} style={{ flex: 1 }}>
                    <Input size="large" style={{ height: "50px" }} prefix={<UserOutlined style={iconStyle} />} placeholder="Username" />
                  </Form.Item>
                </Flex>
                <Flex gap="middle">
                  <Form.Item name="gender" rules={[{ required: true }]} style={{ flex: 1 }}>
                    <Select size="large" style={{ height: "50px" }} placeholder="Select Gender">
                      <Select.Option value="male">Male</Select.Option>
                      <Select.Option value="female">Female</Select.Option>
                      <Select.Option value="others">Others</Select.Option>
                    </Select>
                  </Form.Item>
                  <Form.Item name="date of birth" rules={[{ required: true }]} style={{ flex: 1 }}>
                    <DatePicker size="large" style={{ width: '100%', height: "50px" }} placeholder="Date of Birth" />
                  </Form.Item>
                </Flex>
                <Flex justify="center">
                <Button type="primary" onClick={handleNext} size="large" block style={{ height: "50px", width: "50%"}}>Next Step</Button>
                </Flex>
              </>
            )}

            {currentStep === 1 &&
              <>
                <Form.Item name="email" rules={[{ required: true, type: 'email' }]}>
                  <Input size="large" style={{ height: "50px" }} prefix={<MailOutlined style={iconStyle} />} placeholder="Email" />
                </Form.Item>
                <Form.Item name="phone number" rules={[{ required: true }]}>
                  <Input size="large" style={{ height: "50px" }} prefix={<PhoneOutlined style={iconStyle} />} addonBefore={
                    <Form.Item name="prefix" noStyle rules={[{ required: true }]}>
                      <AutoComplete
                        style={{ width: "60px" }}
                        backfill={true}
                        options={[{ value: '+91' }]} />
                    </Form.Item>
                  } />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true }]}>
                  <Input.Password size="large" style={{ height: "50px" }} prefix={<KeyOutlined style={iconStyle} />} placeholder="Password" />
                </Form.Item>
                <Form.Item name="confirmed password" rules={[{ required: true }]}>
                  <Input.Password size="large" style={{ height: "50px" }} prefix={<KeyOutlined style={iconStyle} />} placeholder="Confirm Password" />
                </Form.Item>
                <Flex gap="small">
                  <Button size="large" style={{ height: "50px" }} block onClick={() => setCurrentStep(0)}>Back</Button>
                  <Button type="primary" onClick={handleNext} size="large" block style={{ height: "50px" }}>Next Step</Button>
                </Flex>
              </>}

            {currentStep === 2 &&
              <>
                <Flex gap="middle">
                  <Form.Item name="country" style={{ flex: 1 }}><Select size="large" style={{ height: "50px" }} placeholder="Country"><Select.Option value="india">India</Select.Option></Select></Form.Item>
                  <Form.Item name="state" style={{ flex: 1 }}><Input size="large" style={{ height: "50px" }} prefix={<EnvironmentOutlined style={iconStyle} />} placeholder="State" /></Form.Item>
                </Flex>
                <Flex gap="middle">
                  <Form.Item name="city" style={{ flex: 1 }}><Input size="large" style={{ height: "50px" }} prefix={<EnvironmentOutlined style={iconStyle} />} placeholder="City" /></Form.Item>
                  <Form.Item name="pincode" style={{ flex: 1 }}><Input size="large" style={{ height: "50px" }} prefix={<PushpinOutlined style={iconStyle} />} placeholder="Pincode" /></Form.Item>
                </Flex>
                <Form.Item name="address"><Input size="large" style={{ height: "50px" }} prefix={<HomeOutlined style={iconStyle} />} placeholder="Address" /></Form.Item>
                <Flex gap="middle">
                  <Form.Item name="bio" style={{ flex: 1 }}><Input size="large" style={{ height: "50px" }} prefix={<ProfileOutlined style={iconStyle} />} placeholder="Bio" /></Form.Item>
                  <Form.Item name="image" style={{ flex: 1 }}><Input size="large" style={{ height: "50px" }} prefix={<PictureOutlined style={iconStyle} />} placeholder="Image URL" /></Form.Item>
                </Flex>
                <Flex gap="small">
                  <Button size="large" style={{ height: "50px" }} block onClick={() => setCurrentStep(1)}>Back</Button>
                  <Button type="primary" htmlType="submit" size="large" block style={{ height: "50px" }}>Complete</Button>
                </Flex>
              </>}
          </Flex>
        </Form>
      </Card>
    </StyledRegisterPage>
  );
}