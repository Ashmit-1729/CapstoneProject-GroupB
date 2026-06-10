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

  const profileContent = (
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={6}>
        <Card className="profile-sidebar">
          <div className="profile-sidebar-content">
            <div className="profile-user-section">
              <Badge
                count={
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<CameraOutlined />}
                    size="small"
                    onClick={() => setIsUploadPictureModalOpen(true)}
                  />
                }
                offset={[-4, 56]}
              >
                <Avatar
                  size={64}
                  icon={<UserOutlined />}
                  src={userDetails?.user_img ?? null}
                  className="profile-avatar"
                >
                  {!userDetails?.user_img && userDetails?.user_first_name?.[0]}
                </Avatar>
              </Badge>
              <div className="profile-user-info">
                <Typography.Title level={4} className="profile-name">
                  {userDetails?.user_first_name} {userDetails?.user_last_name}
                </Typography.Title>

                <Text type="secondary" className="profile-email">
                  {userDetails?.user_email}
                </Text>
              </div>
            </div>

            <div className="profile-meta">
              <div className="profile-meta-item">
                <span className="meta-label">User ID</span>
                <span className="meta-value">
                  {userDetails?.user_unique_id || "--"}
                </span>
              </div>

              <div className="profile-meta-item">
                <span className="meta-label">Phone</span>
                <span className="meta-value">
                  {userDetails?.prefix}
                  {userDetails?.user_phone}
                </span>
              </div>
            </div>

            <div className="profile-actions">
              <Button
                block
                type="primary"
                icon={isEditable ? <SaveOutlined /> : <EditOutlined />}
                onClick={() => {
                  if (isEditable) {
                    formik.handleSubmit();
                  } else {
                    handleEditToggle();
                  }
                }}
              >
                {isEditable ? "Save Profile" : "Edit Profile"}
              </Button>

              {isEditable && (
                <Button
                  block
                  danger
                  icon={<CloseOutlined />}
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </Card>
      </Col>

      <Col xs={24} lg={18}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
          initialValues={userDetails}
        >
          <Card className="section-card" title="Personal Information">
            <Row gutter={[24, 16]}>
              {/* First Name */}
              <Col {...colLayout}>
                <Form.Item
                  label="First Name"
                  name="user_first_name"
                  validateStatus={
                    formik.touched.user_first_name &&
                      formik.errors.user_first_name
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_first_name
                      ? String(formik.errors.user_first_name || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_first_name"
                      value={formik.values.user_first_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_first_name}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Middle Name */}
              <Col {...colLayout}>
                <Form.Item
                  label="Middle Name"
                  name="user_middle_name"
                  validateStatus={
                    formik.touched.user_middle_name &&
                      formik.errors.user_middle_name
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_middle_name
                      ? String(formik.errors.user_middle_name || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_middle_name"
                      value={formik.values.user_middle_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_middle_name || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Last Name */}
              <Col {...colLayout}>
                <Form.Item
                  label="Last Name"
                  name="user_last_name"
                  validateStatus={
                    formik.touched.user_last_name &&
                      formik.errors.user_last_name
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_last_name
                      ? String(formik.errors.user_last_name || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_last_name"
                      value={formik.values.user_last_name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_last_name}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Email */}
              <Col {...colLayout}>
                <Form.Item
                  label="Email"
                  name="user_email"
                  validateStatus={
                    formik.touched.user_email && formik.errors.user_email
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_email
                      ? String(formik.errors.user_email || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_email"
                      value={formik.values.user_email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_email}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Phone */}
              <Col {...colLayout}>
                <Form.Item
                  label="Phone"
                  name="user_phone"
                  validateStatus={
                    formik.touched.user_phone && formik.errors.user_phone
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_phone
                      ? String(formik.errors.user_phone || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_phone"
                      value={formik.values.user_phone}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      addonBefore={userDetails?.prefix}
                    />
                  ) : (
                    <Text>{`${userDetails?.prefix || ""}${userDetails?.user_phone
                      }`}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Gender Dropdown */}
              <Col {...colLayout}>
                <Form.Item
                  label="Gender"
                  name="user_gender"
                  validateStatus={
                    formik.touched.user_gender && formik.errors.user_gender
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_gender
                      ? String(formik.errors.user_gender || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Select
                      value={formik.values.user_gender}
                      onChange={(value) =>
                        formik.setFieldValue("user_gender", value)
                      }
                      onBlur={() => formik.setFieldTouched("user_gender", true)}
                      placeholder="Select Gender"
                    >
                      <Option value="male">Male</Option>
                      <Option value="female">Female</Option>
                      <Option value="other">Other</Option>
                    </Select>
                  ) : (
                    <Text>{userDetails?.user_gender || "N/A"}</Text>
                  )}
                </Form.Item>
              </Col>

              {/* Date of Birth */}
              <Col {...colLayout}>
                <Form.Item
                  label="Date of Birth"
                  validateStatus={
                    formik.touched.user_dob && formik.errors.user_dob
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_dob
                      ? String(formik.errors.user_dob || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <DatePicker
                      style={{ width: "100%" }}
                      value={formik.values.user_dob}
                      // disabledDate={(current) =>
                      //   current && current.valueOf() > Date.now()
                      // }
                      onChange={(date) =>
                        formik.setFieldValue("user_dob", date)
                      }
                      onBlur={() => formik.setFieldTouched("user_dob", true)}
                    />
                  ) : (
                    <Text>
                      {userDetails?.user_dob
                        ? dayjs(userDetails.user_dob).format("DD/MM/YYYY")
                        : "-"}
                    </Text>
                  )}
                </Form.Item>
              </Col>

              {/* Bio */}
              <Col span={24}>
                <Form.Item
                  label="Bio"
                  name="user_bio"
                  validateStatus={
                    formik.touched.user_bio && formik.errors.user_bio
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_bio
                      ? String(formik.errors.user_bio || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input.TextArea
                      name="user_bio"
                      value={formik.values.user_bio}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      rows={4}
                      maxLength={500}
                      showCount
                      placeholder="Tell us something about yourself"
                    />
                  ) : (
                    <Text>{userDetails?.user_bio || "-"}</Text>
                  )}
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Address Details" className="section-card">
            <Row gutter={[24, 16]}>
              <Col {...colLayout}>
                <Form.Item
                  label="Pincode"
                  name="user_pincode"
                  validateStatus={
                    formik.touched.user_pincode && formik.errors.user_pincode
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_pincode
                      ? String(formik.errors.user_pincode || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_pincode"
                      value={formik.values.user_pincode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_pincode || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              <Col {...colLayout}>
                <Form.Item
                  label="Landmark"
                  name="user_landmark"
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_landmark"
                      value={formik.values.user_landmark}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_landmark || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              <Col {...colLayout}>
                <Form.Item
                  label="City"
                  name="user_city"
                  validateStatus={
                    formik.touched.user_city && formik.errors.user_city
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_city
                      ? String(formik.errors.user_city || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_city"
                      value={formik.values.user_city}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_city || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              <Col {...colLayout}>
                <Form.Item
                  label="State"
                  name="user_state"
                  validateStatus={
                    formik.touched.user_state && formik.errors.user_state
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_state
                      ? String(formik.errors.user_state || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_state"
                      value={formik.values.user_state}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_state || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              <Col {...colLayout}>
                <Form.Item
                  label="Country"
                  name="user_country"
                  validateStatus={
                    formik.touched.user_country && formik.errors.user_country
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_country
                      ? String(formik.errors.user_country || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input
                      name="user_country"
                      value={formik.values.user_country}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_country || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
              {/* Address */}
              <Col xs={24}>
                <Form.Item
                  label="Address"
                  name="user_address"
                  validateStatus={
                    formik.touched.user_address && formik.errors.user_address
                      ? "error"
                      : ""
                  }
                  help={
                    formik.touched.user_address
                      ? String(formik.errors.user_address || "")
                      : ""
                  }
                  labelCol={{
                    style: {
                      fontWeight: "bold",
                      padding: !isEditable ? 0 : "",
                    },
                  }}
                >
                  {isEditable ? (
                    <Input.TextArea
                      rows={3}
                      name="user_address"
                      value={formik.values.user_address}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  ) : (
                    <Text>{userDetails?.user_address || "--"}</Text>
                  )}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Form>
      </Col>

      {/* <Divider />
          <OrganizationForm /> */}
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

      <Modal
        title="Change Password"
        open={isPasswordModalOpen}
        onCancel={() => setIsPasswordModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form layout="vertical">
          <Form.Item label="Current Password" required>
            <Input.Password placeholder="Enter current password" />
          </Form.Item>

          <Form.Item label="New Password" required>
            <Input.Password placeholder="Enter new password" />
          </Form.Item>

          <Form.Item label="Confirm New Password" required>
            <Input.Password placeholder="Confirm new password" />
          </Form.Item>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
              marginTop: "24px",
            }}
          >
            <Button onClick={() => setIsPasswordModalOpen(false)}>
              Cancel
            </Button>

            <Button
              type="primary"
              onClick={() => {
                // TODO: Call change password API
                setIsPasswordModalOpen(false);
              }}
            >
              Update Password
            </Button>
          </div>
        </Form>
      </Modal>
      <ProfilePicUploadModal
        isOpen={isUploadPictureModalOpen}
        currentImage={userDetails?.user_img}
        onCancel={() => setIsUploadPictureModalOpen(false)}
        onSave={handleAvatarSave}
      />
    </StyledProfilePage>
  );
};
