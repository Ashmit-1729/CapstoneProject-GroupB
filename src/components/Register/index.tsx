import { Flex, Steps, Card, Typography, Form, Button, Select, DatePicker, Input, AutoComplete, Space, Divider, Avatar } from "antd";
import { useState } from 'react';
import { useFormik } from "formik";
import { StyledRegisterPage } from "./register.styled";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import CryptoJS from "crypto-js";

import { registerAPI } from "src/services/registerAPI";
import {
  UserOutlined, IdcardOutlined, MailOutlined, PhoneOutlined, KeyOutlined,
  EnvironmentOutlined, PushpinOutlined, HomeOutlined,
  PictureOutlined,
} from "@ant-design/icons";

import { validateUsername } from "src/services/validateUsernameAPI";
import { validateEmail } from "src/services/validateEmailAPI";
import { validatePhone } from "src/services/validatePhoneAPI";
import { useNavigate } from "react-router-dom";
import { ProfilePicUploadModal } from "../ProfilePictureUploadModal/ProfilePictureUploadModal";
import { uploadPictureAPI } from "src/services/uploadPictureAPI";

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

type FieldType = {
  user_unique_id: string;
  user_first_name: string;
  user_middle_name?: string;
  user_last_name: string;
  user_email: string;
  user_password: string;
  confirm_password: string;
  prefix: string;
  user_phone: string;
  user_dob: string | null;
  user_gender: string;
  user_bio?: string;
  user_img?: string;
  user_country?: string;
  user_state?: string;
  user_city?: string;
  user_pincode?: string;
  user_address?: string[];
  user_role?: string;
  user_verified?: boolean;
  user_active?: boolean;
  user_org_limit?: number;
};

const validate = async (values: FieldType) => {
  const errors: Partial<Record<keyof FieldType, string>> = {};

  if (!values.user_unique_id) errors.user_unique_id = "Please input your username!";
  else if (values.user_unique_id.length < 3 || values.user_unique_id.length > 50) errors.user_unique_id = "Username must be between 3 and 50 characters";
  else if (!/^[a-zA-Z0-9]+$/.test(values.user_unique_id)) errors.user_unique_id = "Username must be alphanumeric";

  if (!values.user_first_name) errors.user_first_name = "Please input your first name!";
  else if (!/^[a-zA-Z]+$/.test(values.user_first_name)) errors.user_first_name = "First name must contain only letters";

  if (values.user_middle_name && !/^[a-zA-Z]+$/.test(values.user_middle_name)) errors.user_middle_name = "Middle name must contain only letters";

  if (!values.user_last_name) errors.user_last_name = "Please input your last name!";
  else if (!/^[a-zA-Z]+$/.test(values.user_last_name)) errors.user_last_name = "Last name must contain only letters";

  if (!values.user_gender) errors.user_gender = "Please select gender!";

  if (!values.user_dob) errors.user_dob = "Please input your date of birth!";
  else {
    const today = new Date();
    const thirteenYearsAgo = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
    if (new Date(values.user_dob) > thirteenYearsAgo) errors.user_dob = "You must be at least 13 years old.";
  }

  if (!values.user_email) errors.user_email = "Please input your email!";
  else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.user_email)) errors.user_email = "Invalid email address";

  if (!values.prefix) {
    errors.prefix = "Please input phone prefix!";
  } else if (!/^\+\d{1,4}$/.test(values.prefix)) {
    errors.prefix = "Invalid prefix format";
  }

  if (!values.user_phone) errors.user_phone = "Please input your phone number!";
  else if (!/^\d{7,15}$/.test(values.user_phone)) errors.user_phone = "Phone number must be between 7 and 15 digits";

  if (!values.user_password) errors.user_password = "Please input your password!";
  else if (values.user_password.length < 8) errors.user_password = "Password must be at least 8 characters";
  else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/.test(values.user_password)) errors.user_password = "Password must contain an uppercase letter, a number, and a special character";

  if (!values.confirm_password) errors.confirm_password = "Please confirm your password!";
  else if (values.confirm_password !== values.user_password) errors.confirm_password = "Passwords do not match!";

  if (!values.user_country) errors.user_country = "Please select your country!";
  if (values.user_pincode && !/^\d{5,10}$/.test(values.user_pincode)) errors.user_pincode = "Pincode must be between 5 and 10 digits";
  return errors;
}

export default function RegisterPage() {
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [isImgModalOpen, setIsImgModalOpen] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const { Title, Text } = Typography;
  const navigate = useNavigate();

  const iconStyle = { color: "grey", marginRight: 8 };
  const commonInputStyle = { height: "50px" };
  const commonBtnProps = { size: "large" as const, style: { height: "50px" }};

  const handleUsernameBlur = async (username: string) => {
    if (!username) return;
    try {
      const response = await validateUsername(username);
      if (response.success && response.usernameValidation?.exists) {
        setUsernameError("Username already exists");
      } else setUsernameError(null);
    } catch (error) { console.error(error); }
  };

  const handleEmailBlur = async (email: string) => {
    if (!email) return;
    try {
      const response = await validateEmail(email);
      if (response.success && response.emailValidation?.exists) {
        setEmailError("Email already exists");
      } else setEmailError(null);
    } catch (error) { console.error(error); }
  };

  const handlePhoneBlur = async (phone: string) => {
    if (!phone) return;
    try {
      const response = await validatePhone(phone);
      if (response.success && response.phoneValidation?.exists) {
        setPhoneError("Phone already exists");
      } else setPhoneError(null);
    } catch (error) { console.error(error); }
  };

  const formik = useFormik<FieldType>({
    initialValues: {
      user_unique_id: "", user_first_name: "", user_middle_name: "", user_last_name: "",
      user_gender: "", user_dob: null, user_email: "", prefix: "+91", user_phone: "",
      user_password: "", confirm_password: "", user_country: undefined, user_state: "",
      user_city: "", user_pincode: "", user_address: [""], user_bio: "", user_img: "",
    },
    validate,
    onSubmit: async (values, helpers) => {
      if (currentStep < 2) {
        setCurrentStep(currentStep + 1);
        helpers.setSubmitting(false);
        return;
      }

      if (usernameError || phoneError || emailError) {
        ToastMessage.error("Fix the validation problems first");
        return;
      }

      try {
        const encryptedPassword = CryptoJS.AES.encrypt(
          values.user_password || "",
          SECRET_KEY
        ).toString();

        const formData = {
          ...values,
          user_password: encryptedPassword,
          user_verified: "false",
          user_active: true,
          user_org_limit: 1,
        };

        const imageResponse = await uploadPictureAPI(formData.user_img);

        if (imageResponse?.success) {
          ToastMessage.success("Image uploaded successfully", 3)
        } else {
          ToastMessage.error("Failed to upload image", 3);
        }

        const response = await registerAPI(formData);
        if (response?.status === 200 || response?.status === 201 || response?.success === true) {
          ToastMessage.success("User created successfully", 3);
          navigate("/");
        } else {
          ToastMessage.error("Registration failed. Please try again.", 3);
          helpers.setSubmitting(false);
        }
      } catch (err) {
        ToastMessage.error("Something went wrong, please try again.", 3);
        helpers.setSubmitting(false);
      }
    },
  });

  const handleFieldChange = (fieldName: keyof FieldType, value: string): void => {
    formik.setFieldValue(fieldName, value);
    if (fieldName === 'user_unique_id' && usernameError) handleUsernameBlur(value);
    if (fieldName === 'user_email' && emailError) handleEmailBlur(value);
    if (fieldName === 'user_phone' && phoneError) handlePhoneBlur(value);
  };

  const getValidationProps = (fieldName: keyof FieldType, externalError?: string | null) => ({
    validateStatus: externalError || (formik.touched[fieldName] && formik.errors[fieldName]) ? ("error" as const) : ("" as const),
    help: externalError || (formik.touched[fieldName] && formik.errors[fieldName] ? String(formik.errors[fieldName]) : undefined),
  });

  const phoneErrorMsg = phoneError || (formik.touched.user_phone && formik.errors.user_phone) || (formik.touched.prefix && formik.errors.prefix);
  const phoneValidationProps = {
    validateStatus: phoneErrorMsg ? ("error" as const) : ("" as const),
    help: phoneErrorMsg ? String(phoneErrorMsg) : undefined,
  };

  return (
    <StyledRegisterPage>
      <Card style={{ width: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderRadius: 8 }}>
        <Flex vertical align="center" style={{ marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>Let's get signed up!</Title>
          <Text type="secondary">Please enter your details to sign up.</Text>
        </Flex>

        <form onSubmit={formik.handleSubmit}>
          <Form component={false} layout="vertical" preserve={true} autoComplete="off">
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
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_first_name")}>
                      <Input {...formik.getFieldProps("user_first_name")} size="large" style={commonInputStyle} prefix={<UserOutlined style={iconStyle} />} placeholder="First Name" />
                    </Form.Item>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_middle_name")}>
                      <Input {...formik.getFieldProps("user_middle_name")} size="large" style={commonInputStyle} prefix={<IdcardOutlined style={iconStyle} />} placeholder="Middle Name" />
                    </Form.Item>
                  </Flex>

                  <Flex gap="middle">
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_last_name")}>
                      <Input {...formik.getFieldProps("user_last_name")} size="large" style={commonInputStyle} prefix={<UserOutlined style={iconStyle} />} placeholder="Last Name" />
                    </Form.Item>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_unique_id", usernameError)}>
                      <Input
                        {...formik.getFieldProps("user_unique_id")}
                        onBlur={(e) => {
                          formik.handleBlur(e);
                          handleUsernameBlur(e.target.value);
                        }}
                        onChange={(e) => handleFieldChange("user_unique_id", e.target.value)}
                        size="large" style={commonInputStyle} prefix={<UserOutlined style={iconStyle} />} placeholder="Username"
                      />
                    </Form.Item>
                  </Flex>

                  <Flex gap="middle">
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_gender")}>
                      <Select
                        size="large" style={commonInputStyle} placeholder="Select Gender"
                        value={formik.values.user_gender || undefined}
                        onChange={(val) => formik.setFieldValue("user_gender", val)}
                        onBlur={() => formik.setFieldTouched("user_gender", true)}
                      >
                        <Select.Option value="male">Male</Select.Option>
                        <Select.Option value="female">Female</Select.Option>
                        <Select.Option value="others">Others</Select.Option>
                      </Select>
                    </Form.Item>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_dob")}>
                      <DatePicker
                        size="large" style={{ width: '100%', ...commonInputStyle }} placeholder="Date of Birth"
                        value={formik.values.user_dob}
                        disabledDate={(current) => current && current.valueOf() > Date.now()}
                        onChange={(date) => formik.setFieldValue("user_dob", date)}
                        onBlur={() => formik.setFieldTouched("user_dob", true)}
                      />
                    </Form.Item>
                  </Flex>

                  <Flex justify="center">
                    <Button
                      type="primary"
                      {...commonBtnProps}
                      style={{ ...commonBtnProps.style, width: "50%" }}
                      onClick={async () => {
                        await formik.setTouched({ user_first_name: true, user_last_name: true, user_unique_id: true, user_gender: true, user_dob: true });
                        const errors = await formik.validateForm();
                        if (!errors.user_first_name && !errors.user_last_name && !errors.user_unique_id && !errors.user_gender && !errors.user_dob && !usernameError) {
                          setCurrentStep(1);
                        }
                      }}
                    >
                      Next Step
                    </Button>
                  </Flex>
                </>
              )}

              {/* STEP 1: ACCOUNT SECURITY */}
              {currentStep === 1 && (
                <>
                  <Form.Item {...getValidationProps("user_email", emailError)}>
                    <Input
                      {...formik.getFieldProps("user_email")}
                      onChange={(e) => handleFieldChange("user_email", e.target.value)}
                      onBlur={(e) => { formik.handleBlur(e); handleEmailBlur(e.target.value); }}
                      size="large" style={commonInputStyle} prefix={<MailOutlined style={iconStyle} />} placeholder="Email"
                    />
                  </Form.Item>

                  <Form.Item {...phoneValidationProps}>
                    <Space.Compact style={{ width: "100%" }}>
                      <AutoComplete
                        style={{ width: "60px" }}
                        backfill={true}
                        value={formik.values.prefix}
                        onChange={(val) => formik.setFieldValue("prefix", val)}
                        onBlur={() => formik.setFieldTouched("prefix", true)}
                        options={[{ value: '+91' }]}
                      />
                      <Input
                        {...formik.getFieldProps("user_phone")}
                        onChange={(e) => handleFieldChange("user_phone", e.target.value)}
                        onBlur={(e) => { formik.handleBlur(e); handlePhoneBlur(e.target.value); }}
                        size="large" style={commonInputStyle} prefix={<PhoneOutlined style={iconStyle} />}
                      />
                    </Space.Compact>
                  </Form.Item>

                  <Form.Item {...getValidationProps("user_password")}>
                    <Input.Password {...formik.getFieldProps("user_password")} size="large" style={commonInputStyle} prefix={<KeyOutlined style={iconStyle} />} placeholder="Password" />
                  </Form.Item>

                  <Form.Item {...getValidationProps("confirm_password")}>
                    <Input.Password {...formik.getFieldProps("confirm_password")} size="large" style={commonInputStyle} prefix={<KeyOutlined style={iconStyle} />} placeholder="Confirm Password" />
                  </Form.Item>

                  <Flex gap="small">
                    <Button {...commonBtnProps} onClick={() => setCurrentStep(0)}>Back</Button>
                    <Button
                      type="primary"
                      {...commonBtnProps}
                      onClick={async () => {
                        await formik.setTouched({ user_email: true, user_phone: true, user_password: true, confirm_password: true });
                        const errors = await formik.validateForm();
                        if (!errors.user_email && !errors.user_phone && !errors.user_password && !errors.confirm_password && !phoneError && !emailError) {
                          setCurrentStep(2);
                        }
                      }}
                    >
                      Next Step
                    </Button>
                  </Flex>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <Flex gap="middle">
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_country")}>
                      <Select
                        size="large" style={commonInputStyle} placeholder="Country"
                        value={formik.values.user_country || undefined}
                        onChange={(val) => formik.setFieldValue("user_country", val)}
                        onBlur={() => formik.setFieldTouched("user_country", true)}
                        options={[{ value: 'india', label: 'India' }, { value: 'other', label: 'Other' }]}
                      />
                    </Form.Item>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_state")}>
                      <Input {...formik.getFieldProps("user_state")} size="large" style={commonInputStyle} prefix={<EnvironmentOutlined style={iconStyle} />} placeholder="State" />
                    </Form.Item>
                  </Flex>

                  <Flex gap="middle">
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_city")}>
                      <Input {...formik.getFieldProps("user_city")} size="large" style={commonInputStyle} prefix={<EnvironmentOutlined style={iconStyle} />} placeholder="City" />
                    </Form.Item>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_pincode")}>
                      <Input {...formik.getFieldProps("user_pincode")} size="large" style={commonInputStyle} prefix={<PushpinOutlined style={iconStyle} />} placeholder="Pincode" />
                    </Form.Item>
                  </Flex>

                  <Form.Item {...getValidationProps("user_address")}>
                    <Input {...formik.getFieldProps("user_address")} size="large" style={commonInputStyle} prefix={<HomeOutlined style={iconStyle} />} placeholder="Address" />
                  </Form.Item>

                  <Flex gap="middle" vertical>
                    <Form.Item style={{ flex: 1 }} {...getValidationProps("user_bio")}>
                      <Input.TextArea {...formik.getFieldProps("user_bio")} size="large" style={{ height: "120px", resize: "none" }} placeholder="Bio" />
                    </Form.Item>

                    <Form.Item {...getValidationProps("user_img")}>
                      <Flex align="center" justify="center" gap="middle">
                        <Avatar
                          icon={<UserOutlined />}
                          src={formik.values.user_img === "" ? null : formik.values.user_img}
                          size={64}
                          style={{ minWidth: "64px" }}
                        />
                        <Button
                          type="dashed"
                          size="large"
                          style={{ height: "64px" }}
                          icon={<PictureOutlined style={iconStyle} />}
                          onClick={() => setIsImgModalOpen(true)}
                        >
                          {formik.values.user_img ? "Change Profile Picture" : "Set Profile Picture"}
                        </Button>
                      </Flex>
                    </Form.Item>
                  </Flex>

                  <Flex gap="small">
                    <Button {...commonBtnProps} onClick={() => setCurrentStep(1)}>Back</Button>
                    <Button
                      type="primary"
                      htmlType="submit"
                      {...commonBtnProps}
                      loading={formik.isSubmitting}
                    >
                      Complete
                    </Button>
                  </Flex>
                </>
              )}
            </Flex>
          </Form>
        </form>

        <Divider plain style={{ color: "grey", borderColor: "black" }}>or</Divider>
        <Flex justify="center">
          <Button type="default" {...commonBtnProps} style={{ ...commonBtnProps.style, width: '50%' }} onClick={() => navigate("/")}>
            Already a user? Sign in
          </Button>
        </Flex>
      </Card>

      <ProfilePicUploadModal
        isOpen={isImgModalOpen}
        currentImage={formik.values.user_img === "" ? null : formik.values.user_img}
        onCancel={() => setIsImgModalOpen(false)}
        onSave={async (imageSource: string) => {
          formik.setFieldValue("user_img", imageSource);
          setIsImgModalOpen(false);
        }}
      />
    </StyledRegisterPage>
  );
}