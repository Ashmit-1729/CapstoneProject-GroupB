import { StyledLoginPage } from "./login.styled";
import  { Spin } from "antd";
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
import { useFormik } from "formik";
import CryptoJS from "crypto-js";

import { useAppContext } from "src/context/appContext";
import { loginAPI } from "src/services/loginAPI";
import { getSummaryAPI } from "src/services/summaryAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { authService } from "src/services/authService";
import { useEffect, useState } from "react";
import { ForgetPasswordModal } from "../ForgetPasswordModal/ForgetPasswordModal";

const { Title, Text } = Typography;

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

type FieldType = {
  user_unique_id?: string;
  user_password?: string;
  remember?: boolean;
};

type SessionId = string;

const validate = (values: FieldType) => {
  const errors: { [K in keyof FieldType]: string } = {};

  if (!values.user_unique_id) {
    errors.user_unique_id = "Please input your username!";
  }

  if (!values.user_password) {
    errors.user_password = "Please input your password!";
  } else if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*])/.test(values.user_password)) {
    errors.user_password =
      "Password must contain at least one uppercase letter and one special character!";
  }

  return errors;
};

export default function LoginPage() {
  const [isChecking, setChecking] = useState<boolean>(true);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState<boolean>(false);
  const navigate = useNavigate();
  const { setUserDetails } = useAppContext();


  useEffect(() => {
    const sessionId = authService.getSessionToken();
    if (sessionId) {
      navigate('/assets');
    } else {
      setChecking(false);
    }
  }, [navigate]);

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

  const formik = useFormik({
    initialValues: {
      user_unique_id: "",
      user_password: "",
      remember: false
    },
    validate,
    onSubmit: async (values) => {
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
          authService.setSession(response.data.sessionId);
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
    }
  })

  

  return (
    <StyledLoginPage>
      {isChecking ? <Flex><Spin size="large"/></Flex> :(<Card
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

        <form onSubmit={formik.handleSubmit}>
          <Form
          component={false}
            layout="vertical"
            autoComplete="off"
          >
            <Form.Item
              validateStatus={
                formik.touched.user_unique_id && formik.errors.user_unique_id
                  ? "error"
                  : ""
              }
              help={
                formik.touched.user_unique_id && formik.errors.user_unique_id
              }
            >
              <Input
                {...formik.getFieldProps("user_unique_id")}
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

            <Form.Item
              validateStatus={
                formik.touched.user_password && formik.errors.user_password
                  ? "error"
                  : ""
              }
              help={
                formik.touched.user_password && formik.errors.user_password
              }
            >
              <Input.Password
                {...formik.getFieldProps("user_password")}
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
                onClick={() => setIsForgotModalOpen(true)}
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
        </form>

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
      </Card>)}
      <ForgetPasswordModal 
        isOpen={isForgotModalOpen} 
        onCancel={() => setIsForgotModalOpen(false)} 
      />
    </StyledLoginPage>
  );
}