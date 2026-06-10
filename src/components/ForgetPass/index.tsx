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

const { Title, Text } = Typography;

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

type FieldType = {
  user_newpassword?: string;
  user_confirmpassword?: string;
};

export const changePasswordAPI = async (newPassword: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    status: 200,
    data: {
    },
  };
};

const validate = (values: FieldType) => {
  const errors: { [K in keyof FieldType]: string } = {};

  if (!values.user_newpassword) errors.user_newpassword = "Please input your password!";
  else if (values.user_newpassword.length < 8) errors.user_newpassword = "Password must be at least 8 characters";
  else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/.test(values.user_newpassword)) errors.user_newpassword = "Password must contain an uppercase letter, a number, and a special character";

  if (!values.user_confirmpassword) errors.user_confirmpassword = "Please confirm your password!";
  else if (values.user_confirmpassword !== values.user_confirmpassword) errors.user_confirmpassword = "Passwords do not match!";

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
        const response = await changePasswordAPI(encryptedPassword);
        if (
          response &&
          (response.status === 200 || response.status === 201)
        ) {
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
      {(isChecking ? <Spin></Spin> :<Card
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
            Let's Change Your Password
          </Title>

          <Text type="secondary">
            Please enter a new password to change to.
          </Text>
        </Flex>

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
              <Input.Password
                {...formik.getFieldProps("user_newpassword")}
                style={{ height: "50px" }}
                prefix={<KeyOutlined style={{ color: "grey", marginRight: 8 }} />}
                placeholder="New Password"
              />
            </Form.Item>

            <Form.Item
              validateStatus={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword ? "error" : ""}
              help={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword}
            >
              <Input.Password
                {...formik.getFieldProps("user_confirmpassword")}
                style={{ height: "50px" }}
                prefix={<LockOutlined style={{ color: "grey", marginRight: 8 }} />}
                placeholder="Confirm New Password"
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
              >
                Reset Password
              </Button>
            </Form.Item>
          </Form>
        </form>
      </Card>)}
    </StyledForgetPage>
  );
}