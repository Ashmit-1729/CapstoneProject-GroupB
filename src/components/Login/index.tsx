// import { StyledLoginPage } from "./login.styled";
import { Card, Divider, Image, Input, Spin } from "antd";
import {
  Form,
  Checkbox,
  Button,
  Flex,
  Typography,
} from "antd";
import { UserOutlined, KeyOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";

import { useAppContext } from "src/context/appContext";
import { loginAPI } from "src/services/loginAPI";
import { getSummaryAPI } from "src/services/summaryAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { authService } from "src/services/authService";
import { useEffect, useState } from "react";
import { ForgetPasswordModal } from "../ForgetPasswordModal/ForgetPasswordModal";
import { validatePasswordField } from "src/utils/validators";
// import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
// import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
// import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
// import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
// import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
// import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
// import { StyledFormItem } from "src/asserts/UI_components/FormItem/formItem.styled";
// import { StyledDivider } from "src/asserts/UI_components/Divider/divider.styled";
// import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";
import "./Login.css";

const { Text } = Typography;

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

  const passErr = validatePasswordField(values.user_password, false);
  if (passErr) {
    errors.user_password = passErr;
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
      ToastMessage.error("Logout to login again");
      navigate('/');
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


        navigate("/");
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
      const rememberMe = values?.remember || false;


      const formData = {
        user_unique_id,
        user_password: user_password,
      };

      try {
        const response = await loginAPI(formData);
        const sessionId = response?.data?.sessionId;

        if (
          response &&
          (response.status === 200 || response.status === 201)
        ) {
          authService.setSession(response.data.sessionId, rememberMe ? 1 : undefined);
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

  const getValidationProps = (fieldName: keyof FieldType) => ({
    validateStatus: formik.touched[fieldName] && formik.errors[fieldName] ? ("error" as const) : ("" as const),
    help: formik.touched[fieldName] && formik.errors[fieldName] ? formik.errors[fieldName] : undefined,
  });

  return (
    <div className="login-page">
      {isChecking ? (
        <Flex><Spin size="large" /></Flex>
      ) : (
        <Flex vertical align="center" gap="large">
          <img
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            className="login-logo"
          />
          <Card className="login-card">
            <Flex vertical align="center" className="login-header">
              <Typography.Title level={3}>
                Welcome Back
              </Typography.Title>
              <Text type="secondary">
                Please enter your details to sign in.
              </Text>
            </Flex>

            <form onSubmit={formik.handleSubmit}>
              <Form component={false} layout="vertical" autoComplete="off">
                <Form.Item {...getValidationProps("user_unique_id")}>
                  <Input
                    {...formik.getFieldProps("user_unique_id")}
                    className="login-input"
                    prefix={
                      <UserOutlined className="login-icon" aria-hidden="true" />
                    }
                    placeholder="Username"
                    aria-label="Username"
                    aria-required
                  />
                </Form.Item>
                <Form.Item {...getValidationProps("user_password")}>
                  <Input.Password
                    {...formik.getFieldProps("user_password")}
                    className="login-input"
                    prefix={
                      <KeyOutlined className="login-icon" aria-hidden="true" />
                    }
                    placeholder="Password"
                    aria-label="Password"
                    aria-required
                  />
                </Form.Item>

                <Flex justify="space-between" align="center" className="login-remember-row">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox aria-label="Remember me">Remember me</Checkbox>
                  </Form.Item>

                  <Button
                    type="link"
                    onClick={() => setIsForgotModalOpen(true)}
                    className="forgot-password-btn"
                    aria-label="Forgot password, open reset password dialog"
                    aria-haspopup="dialog"
                  >
                    Forgot password?
                  </Button> 
                </Flex>

                <Form.Item className="login-submit">
                  <Button className="full-width" type="primary" htmlType="submit" size="large" aria-label="Sign in to your account">
                    Sign In
                  </Button>
                </Form.Item>
              </Form>
            </form>

            <Divider plain className="login-divider">
              or
            </Divider>

            <Button
              type="default"
              block
              aria-label="Go to sign up page"
              size="large"
              onClick={() => navigate("/register")}
            >
              Not a user? Sign up
            </Button>
          </Card>
        </Flex>
      )}

      <ForgetPasswordModal
        isOpen={isForgotModalOpen}
        onCancel={() => setIsForgotModalOpen(false)}
      />
    </div>
  );
}