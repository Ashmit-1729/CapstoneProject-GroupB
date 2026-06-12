import { StyledLoginPage } from "./login.styled";
import { Image, Spin } from "antd";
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
import { validatePasswordField } from "src/utils/validators";
import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
import { StyledFormItem } from "src/asserts/UI_components/FormItem/formItem.styled";
import { StyledDivider } from "src/asserts/UI_components/Divider/divider.styled";
import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";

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

        console.log("User Summary:", summaryResponse.userSummary);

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
    <StyledLoginPage>
      {isChecking ? (
        <Flex><Spin size="large" /></Flex>
      ) : (
        <Flex vertical align="center" gap="large">
          <StyledLogo
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            width={"250px"}
            backgroundColor='#001529'
            customPadding="20px"
            borderRadius="20px"
            preview={false}
          />
          <StyledCard customWidth="100%" customMaxWidth={400} customBoxShadow="0 4px 12px rgba(0,0,0,0.05)" customBorderRadius={8}>
            <StyledFlex vertical align="center" customMarginBottom={24}>
              <StyledTypography.Title level={3} customMargin={0}>
                Welcome Back
              </StyledTypography.Title>
              <Text type="secondary">
                Please enter your details to sign in.
              </Text>
            </StyledFlex>

            <form onSubmit={formik.handleSubmit}>
              <Form component={false} layout="vertical" autoComplete="off">
                <Form.Item {...getValidationProps("user_unique_id")}>
                  <StyledInput
                    {...formik.getFieldProps("user_unique_id")}
                    customHeight="50px"
                    prefix={
                      <StyledIconWrapper color="grey" marginright={8}>
                        <UserOutlined />
                      </StyledIconWrapper>
                    }
                    placeholder="Username"
                  />
                </Form.Item>
                <Form.Item {...getValidationProps("user_password")}>
                  <StyledInput.Password
                    {...formik.getFieldProps("user_password")}
                    customHeight="50px"
                    prefix={
                      <StyledIconWrapper color="grey" marginright={8}>
                        <KeyOutlined />
                      </StyledIconWrapper>
                    }
                    placeholder="Password"
                  />
                </Form.Item>

                <StyledFlex justify="space-between" align="center" customMarginBottom={24}>
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Remember me</Checkbox>
                  </Form.Item>

                  <StyledButton
                    type="link"
                    onClick={() => setIsForgotModalOpen(true)}
                    width="auto"
                  >
                    Forgot password?
                  </StyledButton>
                </StyledFlex>

                <StyledFormItem customMarginBottom={0}>
                  <StyledButton type="primary" htmlType="submit" size="large">
                    Sign In
                  </StyledButton>
                </StyledFormItem>
              </Form>
            </form>

            <StyledDivider plain customTextColor="grey" customBorderColor="black">
              or
            </StyledDivider>

            <Button
              type="default"
              block
              size="large"
              onClick={() => navigate("/register")}
            >
              Not a user? Sign up
            </Button>
          </StyledCard>
        </Flex>
      )}

      <ForgetPasswordModal
        isOpen={isForgotModalOpen}
        onCancel={() => setIsForgotModalOpen(false)}
      />
    </StyledLoginPage>
  );
}