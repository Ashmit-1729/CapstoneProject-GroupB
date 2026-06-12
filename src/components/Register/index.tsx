import { Flex, Steps, Typography, Form, Spin, Checkbox } from "antd";
import { useEffect, useState } from 'react';
import { useFormik } from "formik";
import { StyledRegisterPage } from "./register.styled";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";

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
import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
import { StyledFormItem } from "src/asserts/UI_components/FormItem/formItem.styled";
import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";
import { StyledAvatar } from "src/asserts/UI_components/Avatar/avatar.styled";
import { StyledDivider } from "src/asserts/UI_components/Divider/divider.styled";
import { StyledDatePicker } from "src/asserts/UI_components/DatePicker/datepicker.styled";
import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
import { StyledSelect } from "src/asserts/UI_components/Select/select.styled";
import { StyledSpaceCompact } from "src/asserts/UI_components/Space/space.styled";
import { StyledLogo } from "src/asserts/UI_components/Logo/logo.styled";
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

  const iconPrefix = (Icon: React.ComponentType) => (
    <StyledIconWrapper color="grey" marginright={8}>
      <Icon />
    </StyledIconWrapper>
  );

  return (
    <StyledRegisterPage>
      {isChecking ? (
        <Flex><Spin size="large" /></Flex>
      ) : (
        <StyledFlex vertical align="center" gap="large" customPadding="40px">
          <StyledLogo
            src={"/icons/deloittelogo.svg"}
            alt="Deloitte Logo"
            width={"250px"}
            backgroundColor='#001529'
            customPadding="20px"
            borderRadius="20px"
            preview={false}
          />
          <StyledCard customWidth="100%" customMaxWidth={700} customBoxShadow="0 4px 12px rgba(0,0,0,0.05)" customBorderRadius={8}>

            <StyledFlex vertical align="center" customMarginBottom={24}>
              <StyledTypography.Title level={3} customMargin={0}>
                Let's get signed up!
              </StyledTypography.Title>
              <Text type="secondary">Please enter your details to sign up.</Text>
            </StyledFlex>

            <form onSubmit={formik.handleSubmit}>
              <Form component={false} layout="vertical" preserve={true} autoComplete="off">
                <StyledFlex vertical gap="large">
                  <StyledFlex justify="center">
                    <Steps
                      size="small"
                      current={currentStep}
                      items={[
                        { title: 'Basic Info' },
                        { title: 'Account Security' },
                        { title: 'Locality and Bio' },
                      ]}
                    />
                  </StyledFlex>

                  {currentStep === 0 && (
                    <>
                      <StyledFlex gap="middle">
                        <StyledFormItem customFlex="1" {...getValidationProps("user_first_name")}>
                          <StyledInput
                            {...formik.getFieldProps("user_first_name")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="First Name"
                          />
                        </StyledFormItem>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_middle_name")}>
                          <StyledInput
                            {...formik.getFieldProps("user_middle_name")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(IdcardOutlined)}
                            placeholder="Middle Name"
                          />
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFlex gap="middle">
                        <StyledFormItem customFlex="1" {...getValidationProps("user_last_name")}>
                          <StyledInput
                            {...formik.getFieldProps("user_last_name")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="Last Name"
                          />
                        </StyledFormItem>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_unique_id", usernameError)}>
                          <StyledInput
                            {...formik.getFieldProps("user_unique_id")}
                            onBlur={(e) => {
                              formik.handleBlur(e);
                              handleUsernameBlur(e.target.value);
                            }}
                            onChange={(e) => handleFieldChange("user_unique_id", e.target.value)}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(UserOutlined)}
                            placeholder="Username"
                          />
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFlex gap="middle">
                        <StyledFormItem customFlex="1" {...getValidationProps("user_gender")}>
                          <StyledSelect
                            customWidth="100%"
                            customHeight="50px"
                            placeholder="Select Gender"
                            value={formik.values.user_gender || undefined}
                            onChange={(val) => formik.setFieldValue("user_gender", val)}
                            onBlur={() => formik.setFieldTouched("user_gender", true)}
                          >
                            <StyledSelect.Option value="male">Male</StyledSelect.Option>
                            <StyledSelect.Option value="female">Female</StyledSelect.Option>
                            <StyledSelect.Option value="others">Others</StyledSelect.Option>
                          </StyledSelect>
                        </StyledFormItem>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_dob")}>
                          <StyledDatePicker
                            size="large"
                            customWidth="100%"
                            customHeight="50px"
                            placeholder="Date of Birth"
                            value={formik.values.user_dob as any}
                            disabledDate={(current) => current && current.valueOf() > Date.now()}
                            onChange={(date) => formik.setFieldValue("user_dob", date)}
                            onBlur={() => formik.setFieldTouched("user_dob", true)}
                          />
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFlex justify="center">
                        <StyledButton
                          type="primary"
                          size="large"
                          customHeight="50px"
                          width="50%"
                          onClick={async () => {
                            await formik.setTouched({ user_first_name: true, user_last_name: true, user_unique_id: true, user_gender: true, user_dob: true });
                            const errors = await formik.validateForm();
                            if (!errors.user_first_name && !errors.user_last_name && !errors.user_unique_id && !errors.user_gender && !errors.user_dob && !usernameError) {
                              setCurrentStep(1);
                            }
                          }}
                        >
                          Next Step
                        </StyledButton>
                      </StyledFlex>
                    </>
                  )}

                  {currentStep === 1 && (
                    <>
                      <StyledFormItem {...getValidationProps("user_email", emailError)}>
                        <StyledInput
                          {...formik.getFieldProps("user_email")}
                          onChange={(e) => handleFieldChange("user_email", e.target.value)}
                          onBlur={(e) => { formik.handleBlur(e); handleEmailBlur(e.target.value); }}
                          size="large"
                          customHeight="50px"
                          prefix={iconPrefix(MailOutlined)}
                          placeholder="Email"
                        />
                      </StyledFormItem>

                      <StyledFormItem {...phoneValidationProps}>
                        <StyledSpaceCompact customWidth="100%">
                          <StyledInput
                            value={formik.values.prefix}
                            onChange={(e) => formik.setFieldValue("prefix", e.target.value)}
                            onBlur={() => formik.setFieldTouched("prefix", true)}
                            customHeight="50px"
                            style={{ width: "80px" }}
                          />
                          <StyledInput
                            {...formik.getFieldProps("user_phone")}
                            onChange={(e) => handleFieldChange("user_phone", e.target.value)}
                            onBlur={(e) => { formik.handleBlur(e); handlePhoneBlur(e.target.value); }}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(PhoneOutlined)}
                          />
                        </StyledSpaceCompact>
                      </StyledFormItem>

                      <StyledFormItem {...getValidationProps("user_password")}>
                        <StyledInput.Password
                          {...formik.getFieldProps("user_password")}
                          size="large"
                          customHeight="50px"
                          prefix={iconPrefix(KeyOutlined)}
                          placeholder="Password"
                        />
                      </StyledFormItem>

                      <StyledFormItem {...getValidationProps("confirm_password")}>
                        <StyledInput.Password
                          {...formik.getFieldProps("confirm_password")}
                          size="large"
                          customHeight="50px"
                          prefix={iconPrefix(KeyOutlined)}
                          placeholder="Confirm Password"
                        />
                      </StyledFormItem>

                      <StyledFlex gap="small">
                        <StyledButton size="large" customHeight="50px" onClick={() => setCurrentStep(0)}>
                          Back
                        </StyledButton>
                        <StyledButton
                          type="primary"
                          size="large"
                          customHeight="50px"
                          onClick={async () => {
                            await formik.setTouched({ user_email: true, user_phone: true, user_password: true, confirm_password: true });
                            const errors = await formik.validateForm();
                            if (!errors.user_email && !errors.user_phone && !errors.user_password && !errors.confirm_password && !phoneError && !emailError) {
                              setCurrentStep(2);
                            }
                          }}
                        >
                          Next Step
                        </StyledButton>
                      </StyledFlex>
                    </>
                  )}

                  {currentStep === 2 && (
                    <>
                      <StyledFlex gap="middle">
                        <StyledFormItem customFlex="1" {...getValidationProps("user_country")}>
                          <StyledSelect
                            customHeight="50px"
                            placeholder="Country"
                            value={formik.values.user_country || undefined}
                            onChange={(val) => formik.setFieldValue("user_country", val)}
                            onBlur={() => formik.setFieldTouched("user_country", true)}
                            options={[{ value: 'india', label: 'India' }, { value: 'other', label: 'Other' }]}
                          />
                        </StyledFormItem>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_state")}>
                          <StyledInput
                            {...formik.getFieldProps("user_state")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(EnvironmentOutlined)}
                            placeholder="State"
                          />
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFlex gap="middle">
                        <StyledFormItem customFlex="1" {...getValidationProps("user_city")}>
                          <StyledInput
                            {...formik.getFieldProps("user_city")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(EnvironmentOutlined)}
                            placeholder="City"
                          />
                        </StyledFormItem>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_pincode")}>
                          <StyledInput
                            {...formik.getFieldProps("user_pincode")}
                            size="large"
                            customHeight="50px"
                            prefix={iconPrefix(PushpinOutlined)}
                            placeholder="Pincode"
                          />
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFormItem {...getValidationProps("user_address")}>
                        <StyledInput
                          {...formik.getFieldProps("user_address")}
                          size="large"
                          customHeight="50px"
                          prefix={iconPrefix(HomeOutlined)}
                          placeholder="Address"
                        />
                      </StyledFormItem>

                      <StyledFlex gap="middle" vertical>
                        <StyledFormItem customFlex="1" {...getValidationProps("user_bio")}>
                          <StyledInput.TextArea
                            {...formik.getFieldProps("user_bio")}
                            size="large"
                            customHeight="120px"
                            customResize="none"
                            placeholder="Bio"
                          />
                        </StyledFormItem>

                        <StyledFormItem {...getValidationProps("user_img")}>
                          <StyledFlex align="center" justify="center" gap="middle">
                            <StyledAvatar
                              icon={<UserOutlined />}
                              src={formik.values.user_img === "" ? null : formik.values.user_img}
                              size={64}
                              customMinWidth="64px"
                            />
                            <StyledButton
                              type="dashed"
                              size="large"
                              customHeight="64px"
                              icon={
                                <StyledIconWrapper color="grey" marginright={8}>
                                  <PictureOutlined />
                                </StyledIconWrapper>
                              }
                              onClick={() => setIsImgModalOpen(true)}
                            >
                              {formik.values.user_img ? "Change Profile Picture" : "Set Profile Picture"}
                            </StyledButton>
                          </StyledFlex>
                        </StyledFormItem>
                      </StyledFlex>

                      <StyledFormItem {...getValidationProps("user_agreement")}>
                        <Checkbox checked={formik.values.user_agreement}
                          onChange={(e) => formik.setFieldValue("user_agreement", e.target.checked)}>
                          I agree to the Terms and Conditions and Privacy Policy
                        </Checkbox>
                      </StyledFormItem>

                      <StyledFlex gap="small">
                        <StyledButton size="large" customHeight="50px" onClick={() => setCurrentStep(1)}>
                          Back
                        </StyledButton>
                        <StyledButton
                          type="primary"
                          htmlType="submit"
                          size="large"
                          customHeight="50px"
                          loading={formik.isSubmitting}
                        >
                          Complete
                        </StyledButton>
                      </StyledFlex>
                    </>
                  )}
                </StyledFlex>
              </Form>
            </form>

            <StyledDivider plain customTextColor="grey" customBorderColor="black">or</StyledDivider>

            <StyledFlex justify="center">
              <StyledButton
                type="default"
                size="large"
                customHeight="50px"
                minWidth="50%"
                onClick={() => navigate("/")}
              >
                Already a user? Sign in
              </StyledButton>
            </StyledFlex>
          </StyledCard>

          <ProfilePicUploadModal
            isOpen={isImgModalOpen}
            currentImage={formik.values.user_img === "" ? null : formik.values.user_img}
            onCancel={() => setIsImgModalOpen(false)}
            onSave={async (imageSource: string) => {
              formik.setFieldValue("user_img", imageSource);
              setIsImgModalOpen(false);
            }}
          />
        </StyledFlex>
      )}
    </StyledRegisterPage>
  );
}