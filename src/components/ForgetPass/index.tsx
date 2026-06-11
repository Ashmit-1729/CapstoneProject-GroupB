import { StyledForgetPage } from "./forgetPass.styled";
import {
  Form,
  Input,
  Button,
  Flex,
  Card,
  Typography,
  Spin,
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
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
import { StyledFormItem } from "src/asserts/UI_components/FormItem/formItem.styled";
import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";

const { Title, Text } = Typography;

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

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
      navigate('/assets');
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
      const encryptedPassword = CryptoJS.AES.encrypt(
        values.user_newpassword,
        SECRET_KEY
      ).toString();

      try {
        const response = await changePassAPI({ password: encryptedPassword, token: token });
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
    <StyledForgetPage>
      {(isChecking ? <Spin></Spin> :
        <Flex vertical align="center" gap="large">
          <StyledLogo
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            width={"250px"}
            backgroundColor='#001529'
            customPadding="20px"
            borderRadius="20px"
            preview={false}
          /><StyledCard
            customWidth={400}
            customBoxShadow="0 4px 12px rgba(0,0,0,0.05)"
            customBorderRadius={8}
          >
            <StyledFlex vertical align="center" customMarginBottom={24}>
              <StyledTypography.Title level={3} customMargin={0}>Let's Change Your Password</StyledTypography.Title>

              <Text type="secondary">
                Please enter a new password to change to.
              </Text>
            </StyledFlex>

            <form onSubmit={formik.handleSubmit}>
              <Form
                component={false}
                layout="vertical"
                autoComplete="off"
              >
                <Form.Item
                  validateStatus={formik.touched.user_newpassword && formik.errors.user_newpassword ? "error" : ""}
                  help={formik.touched.user_newpassword && formik.errors.user_newpassword}
                >
                  <StyledInput.Password
                    {...formik.getFieldProps("user_newpassword")}
                    customHeight="50px"
                    prefix={<StyledIconWrapper color="grey" marginright={8}>
                      <KeyOutlined />
                    </StyledIconWrapper>}
                    placeholder="New Password"
                  />
                </Form.Item>

                <Form.Item
                  validateStatus={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword ? "error" : ""}
                  help={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword}
                >
                  <StyledInput.Password
                    {...formik.getFieldProps("user_confirmpassword")}
                    customHeight="50px"
                    prefix={
                      <StyledIconWrapper color="grey" marginright={8}>
                        <LockOutlined />
                      </StyledIconWrapper>
                    }
                    placeholder="Confirm New Password"
                  />
                </Form.Item>
                <StyledFormItem customMarginBottom={0}>
                  <StyledButton type="primary" htmlType="submit" size="large">
                    Reset Password
                  </StyledButton>
                </StyledFormItem>
              </Form>
            </form>
          </StyledCard> </Flex>)}
    </StyledForgetPage>
  );
}