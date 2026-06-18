import React, { useState, useEffect, useRef } from "react";
import { useAppContext } from "src/context/appContext";
import "./Profile.css";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Typography,
  message,
  Select,
  Card,
  Avatar,
  Tabs,
  Popconfirm,
  Badge,
  DatePicker,
} from "antd";
import {
  EditOutlined,
  SaveOutlined,
  CloseOutlined,
  UserOutlined,
  CameraOutlined,
} from "@ant-design/icons";
import { updateProfileAPI } from "src/services/updateProfileAPI";
import { Logout } from "src/services/logoutAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { ProfilePicUploadModal } from "../ProfilePictureUploadModal/ProfilePictureUploadModal";
import { uploadPictureAPI } from "src/services/uploadPictureAPI";
import { deleteAPI } from "src/services/deleteAPI";
import { ChangePasswordModal } from "../ChangePasswordModal/ChangePasswordModal";
// import { StyledDatePicker } from "src/asserts/UI_components/DatePicker/datepicker.styled";
// import { OrganizationForm } from "./orgProfile";

const { Text } = Typography;

export const Profile = () => {
  const { userDetails, setUserDetails } = useAppContext();
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isUploadPictureModalOpen, setIsUploadPictureModalOpen] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [isEditable, setIsEditable] = useState(false);
  const { Option } = Select;
  const navigate = useNavigate();

  
  const changePasswordBtnRef = useRef<HTMLButtonElement>(null);
  const uploadPictureBtnRef = useRef<HTMLButtonElement>(null);
  const editProfileBtnRef = useRef<HTMLButtonElement>(null);


  const liveRegionRef = useRef<HTMLDivElement>(null);
  const announce = (msg: string) => {
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = "";
      setTimeout(() => {
        if (liveRegionRef.current) liveRegionRef.current.textContent = msg;
      }, 50);
    }
  };

  const onDeleteClick = async () => {
    const resultDelete = await deleteAPI(userDetails.user_unique_id);
    if (resultDelete) {
      ToastMessage.success("Account deleted");
      await Logout();
      const result: boolean = await Logout();
      if (result) {
        setUserDetails(null);
        navigate("/");
      } else {
        ToastMessage.error("There was an problem logging out. Account has been deleted.");
      }
    } else {
      ToastMessage.error("There was a problem deleting account");
    }
  };

  const handleAvatarSave = async (image_link: string | undefined | null) => {
    try {
      const response = await uploadPictureAPI(image_link);
      if (response.success) {
        const updatedUser = {
          ...userDetails,
          user_img: response.image_link,
        };

        setUserDetails(updatedUser);
        sessionStorage.setItem("userDetails", JSON.stringify(updatedUser));

        ToastMessage.success("Profile picture saved!");
        announce("Profile picture updated successfully.");
        setIsUploadPictureModalOpen(false);
   
        setTimeout(() => uploadPictureBtnRef.current?.focus(), 0);
      }
    } catch (error) {
      ToastMessage.error("There was an error saving the profile picture!");
      announce("Error saving profile picture. Please try again.");
    }
  };

  const validate = (values: any) => {
    const errors: any = {};

    if (!values.user_first_name) {
      errors.user_first_name = "First name is required";
    } else if (!/^[a-zA-Z]+$/.test(values.user_first_name))
      errors.user_first_name = "First name must contain only letters";

    if (!values.user_middle_name?.trim()) {
      errors.user_middle_name = "Please input your middle name!";
    } else if (!/^[a-zA-Z]+$/.test(values.user_middle_name.trim())) {
      errors.user_middle_name = "Middle name must contain only letters";
    }

    if (!values.user_last_name?.trim()) {
      errors.user_last_name = "Last name is required";
    } else if (!/^[a-zA-Z]+$/.test(values.user_last_name))
      errors.user_last_name = "Last name must contain only letters";

    if (!values.user_email?.trim()) {
      errors.user_email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.user_email)) {
      errors.user_email = "Enter a valid email address";
    }

    if (!values.user_phone?.trim()) {
      errors.user_phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(values.user_phone)) {

      errors.user_phone = "Enter a valid 10-digit phone number";
    }

    if (!values.user_gender?.trim()) {
      errors.user_gender = "Gender is required";
    }

    if (!values.user_pincode?.trim()) {
      errors.user_pincode = "Pincode is required";
    } else if (!/^[0-9]{6}$/.test(values.user_pincode)) {
      errors.user_pincode = "Enter a valid 6-digit pincode";
    }

    if (!values.user_city?.trim()) {
      errors.user_city = "City is required";
    } else if (!/^[a-zA-Z]+$/.test(values.user_city))
      errors.user_city = "City must contain only letters";

    if (!values.user_state?.trim()) {
      errors.user_state = "State is required";
    }

    if (!values.user_country?.trim()) {
      errors.user_country = "Country is required";
    }

    if (!values.user_address?.trim()) {
      errors.user_address = "Address is required";
    } else if (values.user_address.length > 250) {
      errors.user_address = "Address must not exceed 250 characters";
    }

    if (!values.user_dob) {
      errors.user_dob = "Please input your date of birth!";
    } else {
      const today = new Date();
      const thirteenYearsAgo = new Date(
        today.getFullYear() - 13,
        today.getMonth(),
        today.getDate(),
      );
      if (values.user_dob.toDate() > thirteenYearsAgo) {
        errors.user_dob = "You must be at least 13 years old.";
      }
    }

    if (values.user_bio) {
      if (values.user_bio.trim().length > 500) {
        errors.user_bio = "Bio cannot exceed 500 characters";
      }
    }

    return errors;
  };

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      user_first_name: userDetails?.user_first_name || "",
      user_middle_name: userDetails?.user_middle_name || "",
      user_last_name: userDetails?.user_last_name || "",
      user_gender: userDetails?.user_gender || "",
      user_email: userDetails?.user_email || "",
      user_phone: userDetails?.user_phone || "",
      user_pincode: userDetails?.user_pincode || "",
      user_landmark: userDetails?.user_landmark || "",
      user_city: userDetails?.user_city || "",
      user_state: userDetails?.user_state || "",
      user_country: userDetails?.user_country || "",
      user_address: userDetails?.user_address || "",
      user_dob: userDetails?.user_dob ? dayjs(userDetails.user_dob) : null,
      user_bio: userDetails?.user_bio || "",
    },

    validate,

    onSubmit: (values) => {
      handleFormSubmit(values);
    },
  });

  useEffect(() => {
    if (userDetails) {
      form.setFieldsValue({ ...userDetails });
    }
  }, [userDetails,form]);

  const handleEditToggle = () => {
    const nextEditable = !isEditable;
    setIsEditable(nextEditable);

    announce(nextEditable
      ? "Edit mode enabled. Update your profile details below."
      : "View mode. Your changes have been discarded."
    );
  };

  const handleFormSubmit = async (values: any) => {
    try {
      const response = await updateProfileAPI(values);

      if (response.success) {
        const updatedUser = {
          ...userDetails,
          ...values,
          user_dob: values.user_dob
            ? values.user_dob.toISOString()
            : userDetails?.user_dob,
        };
        setUserDetails(updatedUser);
        sessionStorage.setItem("userDetails", JSON.stringify(updatedUser));
        formik.resetForm({ values: updatedUser });

        message.success("Profile updated successfully!");
        announce("Profile saved successfully.");
        setIsEditable(false);
        
        setTimeout(() => editProfileBtnRef.current?.focus(), 0);
      }
    } catch (error) {
      message.error("Failed to update profile");
      announce("Error: Failed to save profile. Please try again.");
    }
  };

  const handleCancel = () => {
    setIsEditable(false);
    form.setFieldsValue(userDetails);
    formik.resetForm();
    announce("Editing cancelled. Profile restored to saved values.");
  
    setTimeout(() => editProfileBtnRef.current?.focus(), 0);
  };

  const colLayout = isEditable
    ? { xs: 24, sm: 12, lg: 8 }
    : { xs: 24, sm: 12, lg: 6 };


  const fieldIdPrefix = "profile-field";

  const accountSettingsContent = (
   
    <section aria-labelledby="account-settings-heading">
      <h2 id="account-settings-heading" className="sr-only">Account Settings</h2>

      <Card
        title="Password Settings"
        className="section-card"

        aria-labelledby="password-settings-heading"
      >
        <h3 id="password-settings-heading" className="sr-only">Password Settings</h3>
        <Typography.Paragraph>
          Change your account password to keep your account secure.
        </Typography.Paragraph>

        <Button
          type="primary"
          ref={changePasswordBtnRef}
          aria-haspopup="dialog"
          aria-label="Change account password"
          onClick={() => setIsPasswordModalOpen(true)}
        >
          Change Password
        </Button>
      </Card>

      <Card
        title="Danger Zone"
        className="section-card"
        aria-labelledby="danger-zone-heading"
      >
        <h3 id="danger-zone-heading" className="sr-only">Danger Zone</h3>
        <Typography.Paragraph>
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </Typography.Paragraph>

        <Popconfirm
          title="Confirm Delete Account"
          description="Are you sure you want to permanently delete your account? This cannot be undone."
          okText="Yes, delete my account"
          cancelText="No, keep my account"
          okButtonProps={{ danger: true, "aria-label": "Confirm account deletion" }}
          cancelButtonProps={{ "aria-label": "Cancel account deletion" }}
          onConfirm={onDeleteClick}
        >
          {/* aria-describedby links the warning paragraph to the button (WCAG 1.3.1) */}
          <Button
            danger
            aria-label="Delete account permanently"
            aria-describedby="delete-account-warning"
          >
            Delete Account
          </Button>
        </Popconfirm>
        <p id="delete-account-warning" className="sr-only">
          Warning: This will permanently delete your account and all associated data. This action cannot be undone.
        </p>
      </Card>
    </section>
  );

  const renderEditableField = (
    name: string,
    label: string,
    fallback: string = "--",
    customInput?: React.ReactNode,
    customDisplay?: React.ReactNode,
    colProps: any = colLayout
  ) => {
    const isTouched = (formik.touched as any)[name];
    const errorMsg = (formik.errors as any)[name];
    const fieldId = `${fieldIdPrefix}-${name}`;
    const errorId = `${fieldIdPrefix}-${name}-error`;

    return (
      <Col {...colProps}>
        <Form.Item

  htmlFor={fieldId}
  label={label}
  validateStatus={isTouched && errorMsg ? "error" : ""}

  help={
    isTouched && errorMsg ? (
      <span id={errorId} role="alert" aria-live="assertive">
        {String(errorMsg)}
      </span>
    ) : null
  }
  labelCol={{
    style: {
      fontWeight: "bold",
      padding: !isEditable ? 0 : "",
    },
  }}
>
  {isEditable ? (
    customInput || (
      <Input
        id={fieldId}
        aria-required
        aria-invalid={isTouched && !!errorMsg ? true : undefined}
        aria-describedby={
          isTouched && errorMsg ? errorId : undefined
        }
        {...formik.getFieldProps(name)}
      />
    )
  ) : (

    <p id={fieldId} className="profile-read-value">
      {customDisplay || (
        <Text>{(userDetails as any)?.[name] || fallback}</Text>
      )}
    </p>
  )}
</Form.Item>
      </Col>
    );
  };

  const profileContent = (
    <section aria-labelledby="profile-section-heading">
      <h2 id="profile-section-heading" className="sr-only">Profile</h2>

      <Row gutter={[24, 24]}>
        {/* ── Sidebar ─────────────────────────────────────────────── */}
        <Col xs={24} lg={6}>
          {/*
            role="complementary" marks the sidebar as a landmark so keyboard
            users can jump to it via screen reader shortcuts (WCAG 1.3.6)
          */}
          <Card
            className="profile-sidebar"
            role="complementary"
            aria-label="Profile summary and actions"
          >
            <div className="profile-sidebar-content">
              <div className="profile-user-section">
                <Badge
                  count={
                    <Button
                      type="primary"
                      shape="circle"
                      size="small"
                
                      aria-label="Upload profile picture"
                      aria-haspopup="dialog"
                      ref={uploadPictureBtnRef}
                      onClick={() => setIsUploadPictureModalOpen(true)}
                    >
               
                      <CameraOutlined aria-hidden="true" />
                    </Button>
                  }
                  offset={[-4, 56]}
                >
                  <Avatar
                    size={64}
                    icon={<UserOutlined aria-hidden="true" />}
                    src={userDetails?.user_img ?? null}
                    className="profile-avatar"
      
                    aria-label={
                      userDetails?.user_img
                        ? `${userDetails?.user_first_name}'s profile picture`
                        : `${userDetails?.user_first_name}'s avatar initials`
                    }
                  >
                    {!userDetails?.user_img && userDetails?.user_first_name?.[0]}
                  </Avatar>
                </Badge>

                <div className="profile-user-info">
                  {/* level 3 because this sits inside a Card in a section with h2/h3 (WCAG 1.3.1) */}
                  <Typography.Title level={4} className="profile-name" id="sidebar-user-name">
                    {userDetails?.user_first_name} {userDetails?.user_last_name}
                  </Typography.Title>
                  <Text type="secondary" className="profile-email" aria-label={`Email: ${userDetails?.user_email}`}>
                    {userDetails?.user_email}
                  </Text>
                </div>
              </div>

              {/* Metadata — use <dl> for label/value pairs (WCAG 1.3.1) */}
              <div className="profile-meta" aria-label="Account details">
                <dl className="profile-meta-dl">
                  <div className="profile-meta-item">
                    <dt className="meta-label">User ID</dt>
                    <dd className="meta-value">{userDetails?.user_unique_id || "--"}</dd>
                  </div>
                  <div className="profile-meta-item">
                    <dt className="meta-label">Phone</dt>
                    <dd className="meta-value">
                      {/* Wrap phone in <a href="tel:"> for keyboard/AT users (WCAG 2.1.1) */}
                      {userDetails?.user_phone ? (
                        <a
                          href={`tel:${userDetails?.prefix}${userDetails?.user_phone}`}
                          aria-label={`Call ${userDetails?.prefix}${userDetails?.user_phone}`}
                        >
                          {userDetails?.prefix}{userDetails?.user_phone}
                        </a>
                      ) : "--"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="profile-actions" role="group" aria-label="Profile actions">
                <Button
                  block
                  type="primary"
               
                  aria-pressed={isEditable}
                  aria-label={isEditable ? "Save profile changes" : "Edit profile"}
                  ref={editProfileBtnRef}
                  onClick={() => isEditable ? formik.handleSubmit() : handleEditToggle()}
                >
                  {/* Icons are decorative alongside text labels (WCAG 1.1.1) */}
                  {isEditable
                    ? <><SaveOutlined aria-hidden="true" /> Save Profile</>
                    : <><EditOutlined aria-hidden="true" /> Edit Profile</>
                  }
                </Button>

                {isEditable && (
                  <Button
                    block
                    danger
                    aria-label="Cancel profile editing and discard changes"
                    onClick={handleCancel}
                  >
                    <CloseOutlined aria-hidden="true" /> Cancel
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </Col>

        {/* ── Main form ───────────────────────────────────────────── */}
        <Col xs={24} lg={18}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFormSubmit}
            initialValues={userDetails}
          
            noValidate
            aria-label={isEditable ? "Edit profile form" : "Profile information"}
          >
            <Card
              className="section-card"
              title="Personal Information"
              aria-labelledby="personal-info-heading"
            >
              <h3 id="personal-info-heading" className="sr-only">Personal Information</h3>
              <Row gutter={[24, 16]}>
                {renderEditableField("user_first_name", "First Name", "")}
                {renderEditableField("user_middle_name", "Middle Name")}
                {renderEditableField("user_last_name", "Last Name", "")}
                {renderEditableField("user_email", "Email", "")}

                {renderEditableField(
                  "user_phone", "Phone", "--",
                  <Input
                    {...formik.getFieldProps("user_phone")}
                    addonBefore={
                  
                      <span aria-label={`Country code ${userDetails?.prefix}`}>
                        {userDetails?.prefix}
                      </span>
                    }
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                  />,
                  <Text>{`${userDetails?.prefix || ""}${userDetails?.user_phone}`}</Text>
                )}

                {renderEditableField(
                  "user_gender", "Gender", "N/A",
                  <Select
                    value={formik.values.user_gender}
                    onChange={(val) => formik.setFieldValue("user_gender", val)}
                    onBlur={() => formik.setFieldTouched("user_gender", true)}
                    placeholder="Select Gender"
                    aria-required
                    aria-label="Gender"
                  >
                    <Option value="male">Male</Option>
                    <Option value="female">Female</Option>
                    <Option value="other">Other</Option>
                  </Select>
                )}

                {renderEditableField(
                  "user_dob", "Date of Birth", "-",
                  <DatePicker
                    className="datePicker"
                    value={formik.values.user_dob}
                    onChange={(date) => formik.setFieldValue("user_dob", date)}
                    onBlur={() => formik.setFieldTouched("user_dob", true)}
                 
                    inputReadOnly={false}
                    aria-label="Date of birth"
                    aria-required
                  />,
                  <Text>
                    {userDetails?.user_dob
                      ? dayjs(userDetails.user_dob).format("DD/MM/YYYY")
                      : "-"}
                  </Text>
                )}

                {renderEditableField(
                  "user_bio", "Bio", "-",
                  <Input.TextArea
                    {...formik.getFieldProps("user_bio")}
                    autoSize={{ minRows: 4, maxRows: 8 }}
                    maxLength={500}
                    showCount
                    placeholder="Tell us something about yourself"
                    aria-label="Bio"
   
                  />,
                  undefined,
                  { span: 24 }
                )}
              </Row>
            </Card>

            <Card
              title="Address Details"
              className="section-card"
              aria-labelledby="address-details-heading"
            >
              <h3 id="address-details-heading" className="sr-only">Address Details</h3>
              <Row gutter={[24, 16]}>
                {renderEditableField("user_pincode", "Pincode")}
                {renderEditableField("user_landmark", "Landmark")}
                {renderEditableField("user_city", "City")}
                {renderEditableField("user_state", "State")}
                {renderEditableField("user_country", "Country")}
                {renderEditableField(
                  "user_address", "Address", "--",
                  <Input.TextArea
                    {...formik.getFieldProps("user_address")}
                    rows={3}
                    aria-label="Full address"
                  />,
                  undefined,
                  { xs: 24 }
                )}
              </Row>
            </Card>
          </Form>
        </Col>
      </Row>
    </section>
  );

  const tabItems = [
    {
      key: "profile",
      label: "Profile",
      children: profileContent,
    },
    {
      key: "account-settings",
      label: "Account Settings",
      children: accountSettingsContent,
    },
  ];

  return (
    <>
      {/* Visually hidden live region for dynamic announcements (WCAG 4.1.3) */}
      <div
        ref={liveRegionRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />

      <main className="profile-page" aria-labelledby="profile-page-heading">
        <h1 id="profile-page-heading" className="sr-only">User Profile</h1>

        {/* Tabs: Ant Design renders role="tablist" / role="tab" / role="tabpanel"
            and handles arrow-key navigation automatically (WCAG 2.1.1) */}
        <Tabs
          defaultActiveKey="profile"
          items={tabItems}
  
          onChange={(key) => announce(`${key === "profile" ? "Profile" : "Account Settings"} tab selected.`)}
        />

        <ChangePasswordModal
          isOpen={isPasswordModalOpen}
          user_unique_id={userDetails.user_unique_id}
          onCancel={() => {
            setIsPasswordModalOpen(false);
        
            setTimeout(() => changePasswordBtnRef.current?.focus(), 0);
          }}
        />

        <ProfilePicUploadModal
          isOpen={isUploadPictureModalOpen}
          currentImage={userDetails?.user_img}
          onCancel={() => {
            setIsUploadPictureModalOpen(false);
            setTimeout(() => uploadPictureBtnRef.current?.focus(), 0);
          }}
          onSave={handleAvatarSave}
        />
      </main>
    </>
  );
};