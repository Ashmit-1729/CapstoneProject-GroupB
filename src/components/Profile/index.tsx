import React, { useState, useEffect } from "react";
import { useAppContext } from "src/context/appContext";
import { StyledProfilePage } from "./profile.styled";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Space,
  Typography,
  message,
  Divider,
  Select,
  Card,
  Avatar,
  Tabs,
  Modal,
  DatePicker,
  Popconfirm,
  Badge,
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
import { StyledDatePicker } from "src/asserts/UI_components/DatePicker/datepicker.styled";
// import { OrganizationForm } from "./orgProfile";

const { Text } = Typography;

export const Profile = () => {
  const { userDetails, setUserDetails } = useAppContext(); // Replace with your global state management
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isUploadPictureModalOpen, setIsUploadPictureModalOpen] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [isEditable, setIsEditable] = useState(false);
  const { Option } = Select;
  const navigate = useNavigate();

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
        ToastMessage.error("There was an problem logging out. Account has been deleted.")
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
        setIsUploadPictureModalOpen(false);
      }
    } catch (error) {
      ToastMessage.error("There was an error saving the profile picture!");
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
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.user_email)
    ) {
      errors.user_email = "Enter a valid email";
    }

    if (!values.user_phone?.trim()) {
      errors.user_phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(values.user_phone)) {
      errors.user_phone = "Enter a valid phone number";
    }

    // Gender
    if (!values.user_gender?.trim()) {
      errors.user_gender = "Gender is required";
    }

    // Pincode
    if (!values.user_pincode?.trim()) {
      errors.user_pincode = "Pincode is required";
    } else if (!/^[0-9]{6}$/.test(values.user_pincode)) {
      errors.user_pincode = "Enter a valid 6-digit pincode";
    }

    // City
    if (!values.user_city?.trim()) {
      errors.user_city = "City is required";
    } else if (!/^[a-zA-Z]+$/.test(values.user_city))
      errors.user_city = "City must contain only letters";

    // State
    if (!values.user_state?.trim()) {
      errors.user_state = "State is required";
    }

    // Country
    if (!values.user_country?.trim()) {
      errors.user_country = "Country is required";
    }

    // Address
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
    console.log("Validation Dayjs?", dayjs.isDayjs(values.user_dob));

    // Bio Validation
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

  console.log("Errors:", formik.errors);

  useEffect(() => {
    // Pre-fill form with user data when the component mounts
    if (userDetails) {
      console.log(userDetails);
      console.log("DOB Value:", formik.values.user_dob);
      console.log("DOB Type:", typeof formik.values.user_dob);
      console.log("Is Dayjs:", dayjs.isDayjs(formik.values.user_dob));
      form.setFieldsValue({
        ...userDetails,
      });
    }
  }, [userDetails]);

  const handleEditToggle = () => {
    setIsEditable(!isEditable);
  };

  const handleFormSubmit = async (values: any) => {
    try {
      const response = await updateProfileAPI(values);

      if (response.success) {
        const updatedUser = {
          ...userDetails, // preserve existing fields
          ...values, // overwrite only edited fields
          user_dob: values.user_dob
            ? values.user_dob.toISOString()
            : userDetails?.user_dob,
        };
        setUserDetails(updatedUser);

        sessionStorage.setItem("userDetails", JSON.stringify(updatedUser));

        formik.resetForm({
          values: updatedUser,
        });

        message.success("Profile updated successfully!");
        setIsEditable(false);
      }
    } catch (error) {
      message.error("Failed to update profile");
    }
  };

  const handleCancel = () => {
    setIsEditable(false);
    form.setFieldsValue(userDetails); // Reset the form values
    formik.resetForm();
  };

  const colLayout = isEditable
    ? { xs: 24, sm: 12, lg: 8 }
    : { xs: 24, sm: 12, lg: 6 };

  const accountSettingsContent = (
    <>
      <Card title="Password Settings" className="section-card">
        <Typography.Paragraph>
          Change your account password to keep your account secure.
        </Typography.Paragraph>

        <Button type="primary" onClick={() => setIsPasswordModalOpen(true)}>
          Change Password
        </Button>
      </Card>

      <Card title="Danger Zone" className="section-card">
        <Typography.Paragraph>
          Permanently delete your account and all associated data. This action
          cannot be undone.
        </Typography.Paragraph>

        <Popconfirm
          title="Confirm Delete Account"
          description="Are you sure you want to delete your account?"
          okText="Yes"
          cancelText="No"
          onConfirm={onDeleteClick}
        >
          <Button danger>Delete Account</Button>
        </Popconfirm>
      </Card>
    </>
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

    return (
      <Col {...colProps}>
        <Form.Item
          label={label}
          validateStatus={isTouched && errorMsg ? "error" : ""}
          help={isTouched && errorMsg ? String(errorMsg) : ""}
          labelCol={{ style: { fontWeight: "bold", padding: !isEditable ? 0 : "" } }}
        >
          {isEditable ? (
            customInput || <Input {...formik.getFieldProps(name)} />
          ) : (
            customDisplay || <Text>{(userDetails as any)?.[name] || fallback}</Text>
          )}
        </Form.Item>
      </Col>
    );
  }

  const profileContent = (
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={6}>
        <Card className="profile-sidebar">
          <div className="profile-sidebar-content">
            <div className="profile-user-section">
              <Badge
                count={
                  <Button
                    type="primary" shape="circle" icon={<CameraOutlined />} size="small"
                    onClick={() => setIsUploadPictureModalOpen(true)}
                  />
                }
                offset={[-4, 56]}
              >
                <Avatar size={64} icon={<UserOutlined />} src={userDetails?.user_img ?? null} className="profile-avatar">
                  {!userDetails?.user_img && userDetails?.user_first_name?.[0]}
                </Avatar>
              </Badge>
              <div className="profile-user-info">
                <Typography.Title level={4} className="profile-name">
                  {userDetails?.user_first_name} {userDetails?.user_last_name}
                </Typography.Title>
                <Text type="secondary" className="profile-email">{userDetails?.user_email}</Text>
              </div>
            </div>

            <div className="profile-meta">
              <div className="profile-meta-item">
                <span className="meta-label">User ID</span>
                <span className="meta-value">{userDetails?.user_unique_id || "--"}</span>
              </div>
              <div className="profile-meta-item">
                <span className="meta-label">Phone</span>
                <span className="meta-value">{userDetails?.prefix}{userDetails?.user_phone}</span>
              </div>
            </div>

            <div className="profile-actions">
              <Button
                block type="primary" icon={isEditable ? <SaveOutlined /> : <EditOutlined />}
                onClick={() => isEditable ? formik.handleSubmit() : handleEditToggle()}
              >
                {isEditable ? "Save Profile" : "Edit Profile"}
              </Button>
              {isEditable && (
                <Button block danger icon={<CloseOutlined />} onClick={handleCancel}>Cancel</Button>
              )}
            </div>
          </div>
        </Card>
      </Col>

      <Col xs={24} lg={18}>
        <Form form={form} layout="vertical" onFinish={handleFormSubmit} initialValues={userDetails}>

          <Card className="section-card" title="Personal Information">
            <Row gutter={[24, 16]}>
              {renderEditableField("user_first_name", "First Name", "")}
              {renderEditableField("user_middle_name", "Middle Name")}
              {renderEditableField("user_last_name", "Last Name", "")}
              {renderEditableField("user_email", "Email", "")}

              {renderEditableField(
                "user_phone", "Phone", "--",
                <Input {...formik.getFieldProps("user_phone")} addonBefore={userDetails?.prefix} />,
                <Text>{`${userDetails?.prefix || ""}${userDetails?.user_phone}`}</Text>
              )}

              {renderEditableField(
                "user_gender", "Gender", "N/A",
                <Select
                  value={formik.values.user_gender}
                  onChange={(val) => formik.setFieldValue("user_gender", val)}
                  onBlur={() => formik.setFieldTouched("user_gender", true)}
                  placeholder="Select Gender"
                >
                  <Option value="male">Male</Option>
                  <Option value="female">Female</Option>
                  <Option value="other">Other</Option>
                </Select>
              )}

              {renderEditableField(
                "user_dob", "Date of Birth", "-",
                <StyledDatePicker
                  customWidth="100%"
                  value={formik.values.user_dob}
                  onChange={(date) => formik.setFieldValue("user_dob", date)}
                  onBlur={() => formik.setFieldTouched("user_dob", true)}
                />,
                <Text>{userDetails?.user_dob ? dayjs(userDetails.user_dob).format("DD/MM/YYYY") : "-"}</Text>
              )}

              {renderEditableField(
                "user_bio", "Bio", "-",
                <Input.TextArea {...formik.getFieldProps("user_bio")} rows={4} maxLength={500} showCount placeholder="Tell us something about yourself" />,
                undefined,
                { span: 24 }
              )}
            </Row>
          </Card>

          <Card title="Address Details" className="section-card">
            <Row gutter={[24, 16]}>
              {renderEditableField("user_pincode", "Pincode")}
              {renderEditableField("user_landmark", "Landmark")}
              {renderEditableField("user_city", "City")}
              {renderEditableField("user_state", "State")}
              {renderEditableField("user_country", "Country")}

              {renderEditableField(
                "user_address", "Address", "--",
                <Input.TextArea {...formik.getFieldProps("user_address")} rows={3} />,
                undefined,
                { xs: 24 }
              )}
            </Row>
          </Card>

        </Form>
      </Col>
    </Row>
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
    <StyledProfilePage>
      <Tabs defaultActiveKey="profile" items={tabItems} />
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        user_unique_id={userDetails.user_unique_id}
        onCancel={() => setIsPasswordModalOpen(false)}
      />
      <ProfilePicUploadModal
        isOpen={isUploadPictureModalOpen}
        currentImage={userDetails?.user_img}
        onCancel={() => setIsUploadPictureModalOpen(false)}
        onSave={handleAvatarSave}
      />
    </StyledProfilePage>
  );
};
