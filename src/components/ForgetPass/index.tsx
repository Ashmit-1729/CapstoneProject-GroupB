import {
  Form,
  Input,
  Button,
  Flex,
  Card,
  Typography,
  Spin,
  Image,
} from "antd";
import { KeyOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import CryptoJS from "crypto-js";

import { useAppContext } from "src/context/appContext";
import { getSummaryAPI } from "src/services/summaryAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { useEffect, useState } from "react";
import { authService } from "src/services/authService";
import { changePassAPI } from "src/services/changePassAPI";
import { validateConfirmPasswordField, validatePasswordField } from "src/utils/validators";
// import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
// import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
// import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
// import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
// import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
// import { StyledFormItem } from "src/asserts/UI_components/FormItem/formItem.styled";
// import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
// import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";
import "./ForgetPass.css";

const { Title, Text } = Typography;

type FieldType = {
  user_newpassword?: string;
  user_confirmpassword?: string;
};

const validate = (values: FieldType) => {
  const errors: Partial<Record<keyof FieldType, string>> = {};

  const passErr = validatePasswordField(values.user_newpassword);
  if (passErr) errors.user_newpassword = passErr;

  const confirmErr = validateConfirmPasswordField(values.user_confirmpassword, values.user_newpassword);
  if (confirmErr) errors.user_confirmpassword = confirmErr;

  return errors;
};

export default function ForgetPage() {
  const { token } = useParams<{ token: string }>();
  const [isChecking, setChecking] = useState<boolean>(true);

  const navigate = useNavigate();


  useEffect(() => {
    if (!token) {
      navigate("/403");
    }
    const sessionId = authService.getSessionToken();
    if (sessionId) {
      navigate('/');
    } else {
      setChecking(false);
    }
  }, [navigate]);

  const formik = useFormik({
    initialValues: {
      user_newpassword: "",
      user_confirmpassword: "",
    },
    validate,
    onSubmit: async (values) => {
      try {
        const response = await changePassAPI({ password: values.user_newpassword, token: token });
        if (response.success) {
          ToastMessage.success(
            "Password changed successfully!",
            3
          );
          navigate("/");
        } else {
          ToastMessage.error(
            "Failed to change the password.",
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
    <div className="forget-page">
      {(isChecking ? <Spin aria-label="Checking session, please wait"></Spin> :
        <Flex vertical align="center" gap="large">
          <img
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            className="forget-page-logo"
          /><Card className = "forget-page-card">
            <Flex className="forget-page-header" vertical align="center">
              <Typography.Title level={3} aria-label="Let's Change Your Password">Let's Change Your Password</Typography.Title>

              <Text type="secondary">
                Please enter a new password to change to.
              </Text>
            </Flex>

            <form onSubmit={formik.handleSubmit} aria-label="Reset password form">
              <Form
                component={false}
                layout="vertical"
                autoComplete="off"
              >
                <Form.Item
                  validateStatus={formik.touched.user_newpassword && formik.errors.user_newpassword ? "error" : ""}
                  help={formik.touched.user_newpassword && formik.errors.user_newpassword}
                >
                  <Input.Password
                    className="forget-page-input"
                    {...formik.getFieldProps("user_newpassword")}
                    prefix={<KeyOutlined className="forget-page-icon" aria-hidden="true" />}
                    placeholder="New Password"
                  />
                </Form.Item>

                <Form.Item
                  validateStatus={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword ? "error" : ""}
                  help={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword}
                >
                  <Input.Password
                    className="forget-page-input"
                    {...formik.getFieldProps("user_confirmpassword")}
                    prefix={
                      <LockOutlined className="forget-page-icon" aria-hidden="true" />
                    }
                    placeholder="Confirm New Password"
                  />
                </Form.Item>
                <Form.Item className="forget-page-submit">
                  <Button className="full-width" type="primary" htmlType="submit" size="large">
                    Reset Password
                  </Button>
                </Form.Item>
              </Form>
            </form>
          </Card> </Flex>)}
    </div>
  );
}