import React, { useState } from "react";
import { Modal, Form, Input, Button, Flex, Typography } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";

const { Text } = Typography;

interface ForgetPasswordModalProps {
    isOpen: boolean;
    onCancel: () => void;
}

type FieldType = {
    user_email: string;
}

const forgotPasswordAPI = async (email: string) => {
    return new Promise((resolve) => setTimeout(() => resolve({ status: 200 }), 1000));
};

const validateFn = (values: FieldType) => {
    const errors: { user_email?: string } = {};
    if (!values.user_email) {
        errors.user_email = "Please input your email!";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.user_email)) {
        errors.user_email = "Invalid email address";
    }
    return errors;
}

export const ForgetPasswordModal: React.FC<ForgetPasswordModalProps> = ({ isOpen, onCancel }) => {
    const [isLoading, setIsLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            user_email: "",
        },
        validate: validateFn,
        onSubmit: async (values, { resetForm }) => {
            setIsLoading(true);
            try {
                const response = await forgotPasswordAPI(values.user_email);
                if (response) {
                    ToastMessage.success("Reset password link sent successfully!", 3);
                    resetForm();
                    onCancel();
                }
            } catch (error) {
                ToastMessage.error("Failed to send reset link. Please try again.", 3);
            } finally {
                setIsLoading(false);
            }
        },
    });

    return (
        <Modal
            title="Reset Password"
            open={isOpen}
            onCancel={() => {
                formik.resetForm();
                onCancel();
            }}
            footer={null}
            destroyOnHidden
        >
            <Flex vertical gap="middle" style={{ marginTop: "16px" }}>
                <Text type="secondary">
                    Enter the email address associated with your account and we'll send you a link to reset your password.
                </Text>

                <form onSubmit={formik.handleSubmit}>
                    <Form component={false} layout="vertical">
                        <Form.Item
                            validateStatus={formik.touched.user_email && formik.errors.user_email ? "error" : ""}
                            help={formik.touched.user_email && formik.errors.user_email}
                        >
                            <Input
                                {...formik.getFieldProps("user_email")}
                                size="large"
                                style={{ height: "50px" }}
                                prefix={<MailOutlined style={{ color: "grey", marginRight: 8 }} />}
                                placeholder="Enter your email"
                            />
                        </Form.Item>

                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            size="large"
                            loading={isLoading}
                            style={{ marginTop: "8px" }}
                        >
                            Send Reset Link
                        </Button>
                    </Form>
                </form>
            </Flex>
        </Modal>
    );
};