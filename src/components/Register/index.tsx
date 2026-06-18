import { Flex, Steps, Typography, Form, Spin, Checkbox, Image, Card, Input, Space, Select, DatePicker, Avatar, Divider, Button } from "antd";
import { useEffect, useState } from 'react';
import { useFormik } from "formik";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import "./Register.css";
import { registerAPI } from "src/services/registerAPI";
import {
  UserOutlined, IdcardOutlined, MailOutlined, PhoneOutlined, KeyOutlined,
  EnvironmentOutlined, PushpinOutlined, HomeOutlined,
  PictureOutlined,
} from "@ant-design/icons";

import { validateUsername } from "src/services/validateUsernameAPI";
import { validateEmailAPI } from "src/services/validateEmailAPI";
import { validatePhone } from "src/services/validatePhoneAPI";
import { useNavigate } from "react-router-dom";
import { ProfilePicUploadModal } from "../ProfilePictureUploadModal/ProfilePictureUploadModal";
import { uploadPictureAPI } from "src/services/uploadPictureAPI";
import { REGEX, validateAge13, validateConfirmPasswordField, validateEmailField, validateName, validatePasswordField, validatePhoneField, validateUsernameField } from "src/utils/validators";
// import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
// import { Flex } from "src/asserts/UI_components/Flex/flex.styled";
// import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
// import { Form.Item } from "src/asserts/UI_components/FormItem/formItem.styled";
// import { Input } from "src/asserts/UI_components/Input/input.styled";
// import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
// import { StyledAvatar } from "src/asserts/UI_components/Avatar/avatar.styled";
// import { StyledDivider } from "src/asserts/UI_components/Divider/divider.styled";
// import { StyledDatePicker } from "src/asserts/UI_components/DatePicker/datepicker.styled";
// import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
// import { Select } from "src/asserts/UI_components/Select/select.styled";
// import { Space.Compact } from "src/asserts/UI_components/Space/space.styled";
// import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";
import { authService } from "src/services/authService";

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
  user_agreement?: boolean;
  user_verified?: boolean;
  user_active?: boolean;
  user_org_limit?: number;
};

const validate = async (values: FieldType) => {
  const errors: Partial<Record<keyof FieldType, string>> = {};

  const userErr = validateUsernameField(values.user_unique_id);
  if (userErr) errors.user_unique_id = userErr;

  const fNameErr = validateName(values.user_first_name, "first name");
  if (fNameErr) errors.user_first_name = fNameErr;

  if (values.user_middle_name && !REGEX.LETTERS_ONLY.test(values.user_middle_name)) {
    errors.user_middle_name = "Middle name must contain only letters";
  }

  const lNameErr = validateName(values.user_last_name, "last name");
  if (lNameErr) errors.user_last_name = lNameErr;

  if (!values.user_gender) errors.user_gender = "Please select gender!";

  const dobErr = validateAge13(values.user_dob);
  if (dobErr) errors.user_dob = dobErr;

  const emailErr = validateEmailField(values.user_email);
  if (emailErr) errors.user_email = emailErr;

  if (!values.prefix) errors.prefix = "Please input phone prefix!";
  else if (!REGEX.PREFIX.test(values.prefix)) errors.prefix = "Invalid prefix format";

  const phoneErr = validatePhoneField(values.user_phone);
  if (phoneErr) errors.user_phone = phoneErr;

  const passErr = validatePasswordField(values.user_password);
  if (passErr) errors.user_password = passErr;

  const confirmErr = validateConfirmPasswordField(values.confirm_password, values.user_password);
  if (confirmErr) errors.confirm_password = confirmErr;

  if (!values.user_country) errors.user_country = "Please select your country!";
  if (values.user_pincode && !REGEX.PINCODE.test(values.user_pincode)) {
    errors.user_pincode = "Pincode must be between 5 and 10 digits";
  }

  if (!values.user_agreement) errors.user_agreement = "You must accept the terms and conditions";

  return errors;
};

export default function RegisterPage() {
  const [isChecking, setChecking] = useState<boolean>(true);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [isImgModalOpen, setIsImgModalOpen] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const { Text } = Typography;
  const navigate = useNavigate();


  useEffect(() => {
    const sessionId = authService.getSessionToken();
    if (sessionId) {
      ToastMessage.error("Logout to register");
      navigate('/');
    } else {
      setChecking(false);
    }
  }, [navigate]);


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
      const response = await validateEmailAPI(email);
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
      user_city: "", user_pincode: "", user_address: [""], user_bio: "", user_img: "", user_agreement: false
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
        const formData = {
          ...values,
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

  const iconPrefix = (Icon: React.ElementType) => (
    <Icon className="register-icon" aria-hidden="true" />
  );

  return (
    <div className="register-page">
      {isChecking ? (
        <Flex><Spin size="large" /></Flex>
      ) : (
        <Flex vertical align="center" gap="large" className="register-wrapper">
          <img
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            className="register-logo"
          />
          <Card className="register-card" aria-labelledby="register-heading">

            <Flex vertical align="center" className="register-header">
              <Typography.Title level={3}>
                Let's get signed up!
              </Typography.Title>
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
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_first_name")}>
                          <Input
                            {...formik.getFieldProps("user_first_name")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="First Name"
                            aria-label="First name" aria-required
                          />
                        </Form.Item>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_middle_name")}>
                          <Input
                            {...formik.getFieldProps("user_middle_name")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(IdcardOutlined)}
                            placeholder="Middle Name"
                            aria-label="Middle name"
                          />
                        </Form.Item>
                      </Flex>

                      <Flex gap="middle">
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_last_name")}>
                          <Input
                            {...formik.getFieldProps("user_last_name")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="Last Name"
                            aria-label="Last name" aria-required
                          />
                        </Form.Item>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_unique_id", usernameError)}>
                          <Input
                            {...formik.getFieldProps("user_unique_id")}
                            onBlur={(e) => {
                              formik.handleBlur(e);
                              handleUsernameBlur(e.target.value);
                            }}
                            onChange={(e) => handleFieldChange("user_unique_id", e.target.value)}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="Username"
                            aria-label="Username"
                            aria-required
                          />
                        </Form.Item>
                      </Flex>

                      <Flex gap="middle">
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_gender")}>
                          <Select
                            className="register-select"
                            placeholder="Select Gender"
                            value={formik.values.user_gender || undefined}
                            onChange={(val) => formik.setFieldValue("user_gender", val)}
                            onBlur={() => formik.setFieldTouched("user_gender", true)}
                            aria-label="Gender"
                            aria-required
                          >
                            <Select.Option value="male">Male</Select.Option>
                            <Select.Option value="female">Female</Select.Option>
                            <Select.Option value="others">Others</Select.Option>
                          </Select>
                        </Form.Item>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_dob")}>
                          <DatePicker
                            size="large"
                            className="register-datepicker"
                            placeholder="Date of Birth"
                            value={formik.values.user_dob as any}
                            disabledDate={(current) => current && current.valueOf() > Date.now()}
                            onChange={(date) => formik.setFieldValue("user_dob", date)}
                            onBlur={() => formik.setFieldTouched("user_dob", true)}
                            aria-label="Date of birth"
                            aria-required
                          />
                        </Form.Item>
                      </Flex>

                      <Flex justify="center">
                        <Button
                          type="primary"
                          size="large"
                          className="register-next-btn"
                          aria-label="Proceed to next step"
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

                  {currentStep === 1 && (
                    <>
                      <Form.Item {...getValidationProps("user_email", emailError)}>
                        <Input
                          {...formik.getFieldProps("user_email")}
                          onChange={(e) => handleFieldChange("user_email", e.target.value)}
                          onBlur={(e) => { formik.handleBlur(e); handleEmailBlur(e.target.value); }}
                          size="large"
                          className="register-input"
                          prefix={iconPrefix(MailOutlined)}
                          placeholder="Email"
                          aria-label="Email address"
                          aria-required
                        />
                      </Form.Item>

                      <Form.Item {...phoneValidationProps}>
                        <Space.Compact className="register-space-compact">
                          <Input
                            value={formik.values.prefix}
                            onChange={(e) => formik.setFieldValue("prefix", e.target.value)}
                            onBlur={() => formik.setFieldTouched("prefix", true)}
                            className="register-prefix-input"
                            aria-label="Phone country prefix"
                            aria-required
                          />
                          <Input
                            {...formik.getFieldProps("user_phone")}
                            onChange={(e) => handleFieldChange("user_phone", e.target.value)}
                            onBlur={(e) => { formik.handleBlur(e); handlePhoneBlur(e.target.value); }}
                            size="large"
                            className="register-phone-input"
                            prefix={iconPrefix(PhoneOutlined)}
                            aria-label="Phone number"
                            aria-required
                          />
                        </Space.Compact>
                      </Form.Item>

                      <Form.Item {...getValidationProps("user_password")}>
                        <Input.Password
                          {...formik.getFieldProps("user_password")}
                          size="large"
                          className="register-input"
                          prefix={iconPrefix(KeyOutlined)}
                          placeholder="Password"
                          aria-label="Password" aria-required
                        />
                      </Form.Item>

                      <Form.Item {...getValidationProps("confirm_password")}>
                        <Input.Password
                          {...formik.getFieldProps("confirm_password")}
                          size="large"
                          className="register-input"
                          prefix={iconPrefix(KeyOutlined)}
                          placeholder="Confirm Password"
                          aria-label="Confirm password" aria-required
                        />
                      </Form.Item>

                      <Flex gap="small">
                        <Button size="large" className="register-nav-btn" onClick={() => setCurrentStep(0)} aria-label="Go back to basic info">Back</Button>
                        <Button type="primary" size="large" className="register-nav-btn" aria-label="Proceed to locality and bio step"
                          onClick={async () => {
                            await formik.setTouched({ user_email: true, user_phone: true, user_password: true, confirm_password: true });
                            const errors = await formik.validateForm();
                            if (!errors.user_email && !errors.user_phone && !errors.user_password && !errors.confirm_password && !phoneError && !emailError) {
                              setCurrentStep(2);
                            }
                          }}
                        >Next Step</Button>
                      </Flex>
                    </>
                  )}

                  {currentStep === 2 && (
                    <>
                      <Flex gap="middle">
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_country")}>
                          <Select
                            className="register-input"
                            placeholder="Country"
                            value={formik.values.user_country || undefined}
                            onChange={(val) => formik.setFieldValue("user_country", val)}
                            onBlur={() => formik.setFieldTouched("user_country", true)}
                            options={[{ value: 'india', label: 'India' }, { value: 'other', label: 'Other' }]}
                            aria-label="Country" aria-required
                          />
                        </Form.Item>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_state")}>
                          <Input
                            {...formik.getFieldProps("user_state")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(EnvironmentOutlined)}
                            placeholder="State"
                            aria-label="State"
                          />
                        </Form.Item>
                      </Flex>

                      <Flex gap="middle">
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_city")}>
                          <Input
                            {...formik.getFieldProps("user_city")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(EnvironmentOutlined)}
                            placeholder="City"
                            aria-label="City"
                          />
                        </Form.Item>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_pincode")}>
                          <Input
                            {...formik.getFieldProps("user_pincode")}
                            size="large"
                            className="register-input"
                            prefix={iconPrefix(PushpinOutlined)}
                            placeholder="Pincode"
                            aria-label="Pincode"
                          />
                        </Form.Item>
                      </Flex>

                      <Form.Item {...getValidationProps("user_address")}>
                        <Input
                          {...formik.getFieldProps("user_address")}
                          size="large"
                          className="register-input"
                          prefix={iconPrefix(HomeOutlined)}
                          placeholder="Address"
                          aria-label="Address"
                        />
                      </Form.Item>

                      <Flex gap="middle" vertical>
                        <Form.Item className="register-form-item-flex" {...getValidationProps("user_bio")}>
                          <Input.TextArea
                            {...formik.getFieldProps("user_bio")}
                            size="large"
                            className="register-textarea"
                            placeholder="Bio"
                            aria-label="Bio"
                          />
                        </Form.Item>

                        <Form.Item {...getValidationProps("user_img")}>
                          <Flex align="center" justify="center" gap="middle">
                            <Avatar
                              icon={<UserOutlined aria-hidden="true" />}
                              src={formik.values.user_img === "" ? null : formik.values.user_img}
                              size={64}
                              className="register-avatar"
                              aria-label={formik.values.user_img ? "Current profile picture" : "No profile picture set"}
                            />
                            <Button
                              type="dashed"
                              size="large"
                              className="register-pic-btn"
                              icon={<PictureOutlined className="register-icon" aria-hidden="true" />}
                              onClick={() => setIsImgModalOpen(true)}
                              aria-label={formik.values.user_img ? "Change profile picture" : "Set profile picture"}
                              aria-haspopup="dialog"
                            >
                              {formik.values.user_img ? "Change Profile Picture" : "Set Profile Picture"}
                            </Button>
                          </Flex>
                        </Form.Item>
                      </Flex>

                      <Form.Item {...getValidationProps("user_agreement")}>
                        <Checkbox checked={formik.values.user_agreement}
                          onChange={(e) => formik.setFieldValue("user_agreement", e.target.checked)}
                          aria-label="I agree to the Terms and Conditions and Privacy Policy" aria-required>
                          I agree to the Terms and Conditions and Privacy Policy
                        </Checkbox>
                      </Form.Item>

                      <Flex gap="small">
                        <Button size="large" className="register-nav-btn" onClick={() => setCurrentStep(1)} aria-label="Go back to account security">Back</Button>
                        <Button type="primary" htmlType="submit" size="large" className="register-submit-btn" loading={formik.isSubmitting} aria-label="Complete registration">Complete</Button>
                      </Flex>
                    </>
                  )}
                </Flex>
              </Form>
            </form>

            <Divider plain className="register-divider">or</Divider>

            <Flex justify="center">
              <Button type="default" size="large" className="register-signin-btn" onClick={() => navigate("/")}>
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
        </Flex>
      )}
    </div>
  );
}