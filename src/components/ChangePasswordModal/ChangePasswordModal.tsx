import { Button, Flex, Form, Input, Modal } from "antd";
import { useFormik } from "formik";
import { useEffect } from "react";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { verifyPassAPI } from "src/services/verifyPassAPI";
import CryptoJS from "crypto-js";
import { changePassAPI } from "src/services/changePassAPI";
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";

interface ChangePasswordModalProps {
    isOpen: boolean;
    user_unique_id: string;
    onCancel: () => void;
}

type FieldType = {
    current_password: string,
    user_newpassword: string,
    user_confirmpassword: string,
}

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

const validateFn = (values: FieldType) => {
    const errors: Record<string, string> = {};
    if (!values.current_password) {
        errors.current_password = "Please enter your current password!";
    }
    if (!values.user_newpassword) {
        errors.user_newpassword = "Please enter your new password!";
    } else if (values.user_newpassword.length < 8) {
        errors.user_newpassword = "Password must be at least 8 characters long!";
    } else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/.test(values.user_newpassword)) {
        errors.user_newpassword = "Must contain an uppercase letter, a number, and a special character!";
    }
    if (!values.user_confirmpassword) {
        errors.user_confirmpassword = "Please confirm your new password!";
    } else if (values.user_confirmpassword !== values.user_newpassword) {
        errors.user_confirmpassword = "Passwords do not match!";
    }

    return errors;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
    isOpen,
    user_unique_id,
    onCancel,
}) => {

    const formik = useFormik({
        initialValues: {
            current_password: "",
            user_newpassword: "",
            user_confirmpassword: ""
        },
        validate: validateFn,
        onSubmit: async (values) => {
            try {
                const encryptedPasswordCurr = CryptoJS.AES.encrypt(
                    values.current_password,
                    SECRET_KEY
                ).toString();
                const encryptedPasswordNew = CryptoJS.AES.encrypt(
                    values.user_newpassword,
                    SECRET_KEY
                ).toString();
                const response = await verifyPassAPI(user_unique_id, encryptedPasswordCurr);
                if (response?.success) {
                    const responseChange = await changePassAPI({ password: encryptedPasswordNew, user_unique_id: user_unique_id });
                    if (responseChange?.success) {
                        ToastMessage.success("Password changed successfully!", 3);
                        formik.resetForm();
                        onCancel();
                    } else {
                        ToastMessage.error("Coudn't change password");
                    }
                } else {
                    ToastMessage.error("Incorrect current password.", 3);
                }
            } catch (error) {
                ToastMessage.error("Something went wrong. Please try again.", 3);
            }
        }
    })

    useEffect(() => {
        if (!isOpen) {
            formik.resetForm();
        }
    }, [isOpen]);

    return (
        < Modal
            title="Change Password"
            open={isOpen}
            onCancel={onCancel}
            footer={null}
            destroyOnClose
        >
            <form onSubmit={formik.handleSubmit}>
                <Form component={false} layout="vertical">
                    <Form.Item
                        label="Current Password"
                        required
                        validateStatus={formik.touched.current_password && formik.errors.current_password ? "error" : ""}
                        help={formik.touched.current_password && formik.errors.current_password}
                    >
                        <Input.Password
                            {...formik.getFieldProps("current_password")}
                            placeholder="Enter Current Password"
                        />
                    </Form.Item>

                    <Form.Item
                        label="New Password"
                        required
                        validateStatus={formik.touched.user_newpassword && formik.errors.user_newpassword ? "error" : ""}
                        help={formik.touched.user_newpassword && formik.errors.user_newpassword}
                    >
                        <Input.Password
                            {...formik.getFieldProps("user_newpassword")}
                            placeholder="Enter New Password"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Confirm New Password"
                        required
                        validateStatus={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword ? "error" : ""}
                        help={formik.touched.user_confirmpassword && formik.errors.user_confirmpassword}
                    >
                        <Input.Password
                            {...formik.getFieldProps("user_confirmpassword")}
                            placeholder="Confirm New Password"
                        />
                    </Form.Item>

                    <StyledFlex justify="end" gap="middle" customMarginTop={24}>
                        <Button onClick={onCancel} disabled={formik.isSubmitting}>
                        Cancel
                    </Button>

                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={formik.isSubmitting}
                        >
                            Update Password
                        </Button>
                    </StyledFlex>
                </Form>
            </form>
        </Modal >)
}