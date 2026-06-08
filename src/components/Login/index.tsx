import { StyledLoginPage } from "./login.styled";
import type { FormProps } from "antd";
import {
  Form,
  Input,
  Checkbox,
  Button,
  Flex,
  Card,
  Typography,
  Divider,
} from "antd";
import { UserOutlined, KeyOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";

import { useAppContext } from "src/context/appContext";
import { loginAPI } from "src/services/loginApi";
import { getSummaryAPI } from "src/services/summaryAPi";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";

const { Title, Text } = Typography;

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

type FieldType = {
  user_unique_id?: string;
  user_password?: string;
  remember?: boolean;
};

type SessionId = string;

export default function LoginPage() {
  const navigate = useNavigate();
  const { setUserDetails } = useAppContext();

  const getSummary = async (sessionId: SessionId) => {
    try {
      const summaryResponse = await getSummaryAPI(sessionId);

      if (summaryResponse) {
        setUserDetails(summaryResponse.userSummary);

        sessionStorage.setItem(
          "userDetails",
          JSON.stringify(summaryResponse.userSummary)
        );

        console.log("User Summary:", summaryResponse.userSummary);

        navigate("/assets");
      } else {
        ToastMessage.error(
          "Something went wrong please try again",
          3
        );
      }
    } catch (error) {
      ToastMessage.error(
        "Something went wrong please try again",
        3
      );
    }
  };

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    const user_unique_id = values?.user_unique_id || "";
    const user_password = values?.user_password || "";

    const encryptedPassword = CryptoJS.AES.encrypt(
      user_password,
      SECRET_KEY
    ).toString();

    const formData = {
      user_unique_id,
      user_password: encryptedPassword,
    };

    try {
      const response = await loginAPI(formData);

      const sessionId = response?.data?.sessionId;

      if (
        response &&
        (response.status === 200 || response.status === 201)
      ) {
        getSummary(sessionId);
      } else {
        ToastMessage.error(
          "Please add valid credentials",
          3
        );
      }
    } catch (err) {
      ToastMessage.error(
        "Something went wrong please try again",
        3
      );
    }
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <StyledLoginPage>
      <Card
        style={{
          width: 400,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          borderRadius: 8,
        }}
      >
        <Flex
          vertical
          align="center"
          style={{ marginBottom: 24 }}
        >
          <Title level={3} style={{ margin: 0 }}>
            Welcome Back
          </Title>

          <Text type="secondary">
            Please enter your details to sign in.
          </Text>
        </Flex>

        <Form
          name="login"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            name="user_unique_id"
            rules={[
              {
                required: true,
                message: "Please input your username!",
              },
            ]}
          >
            <Input
              style={{ height: "50px" }}
              prefix={
                <UserOutlined
                  style={{
                    color: "grey",
                    marginRight: 8,
                  }}
                />
              }
              placeholder="Username"
            />
          </Form.Item>

          <Form.Item<FieldType>
            name="user_password"
            rules={[
              {
                required: true,
                message: "Please input your password!",
              },
              {
                pattern: /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
                message:
                  "Password must contain at least one uppercase letter and one special character!",
              },
            ]}
          >
            <Input.Password
              style={{ height: "50px" }}
              prefix={
                <KeyOutlined
                  style={{
                    color: "grey",
                    marginRight: 8,
                  }}
                />
              }
              placeholder="Password"
            />
          </Form.Item>

          <Flex
            justify="space-between"
            align="center"
            style={{ marginBottom: 24 }}
          >
            <Form.Item
              name="remember"
              valuePropName="checked"
              noStyle
            >
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Button
              type="link"
              onClick={() =>
                alert("Forgot Password functionality pending")
              }
              style={{ padding: 0 }}
            >
              Forgot password?
            </Button>
          </Flex>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Divider
          plain
          style={{
            color: "grey",
            borderColor: "black",
          }}
        >
          or
        </Divider>

        <Button
          type="default"
          block
          size="large"
          onClick={() => navigate("/register")}
        >
          Not a user? Sign up
        </Button>
      </Card>
    </StyledLoginPage>
  );
}