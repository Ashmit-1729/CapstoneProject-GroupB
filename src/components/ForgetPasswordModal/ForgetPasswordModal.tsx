import React, { useState } from "react";
import { Modal, Form, Input, Button, Flex, Typography } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { useFormik } from "formik";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { validateEmailField } from "src/utils/validators";
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
import StyledButton from "src/asserts/UI_components/ButtonComponent/button.styled";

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

const validate = (values: FieldType) => {
    const errors: { user_email?: string } = {};

    const emailErr = validateEmailField(values.user_email);
    if (emailErr) errors.user_email = emailErr;

    return errors;
}

export const ForgetPasswordModal: React.FC<ForgetPasswordModalProps> = ({ isOpen, onCancel }) => {
    const [isLoading, setIsLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            user_email: "",
        },
        validate: validate,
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
            destroyOnClose
        >
            <StyledFlex vertical gap="middle" customMarginTop={16}>
                <Text type="secondary">
                    Enter the email address associated with your account and we'll send you a link to reset your password.
                </Text>

                <form onSubmit={formik.handleSubmit}>
                    <Form component={false} layout="vertical">
                        <Form.Item
                            validateStatus={formik.touched.user_email && formik.errors.user_email ? "error" : ""}
                            help={formik.touched.user_email && formik.errors.user_email}
                        >
                            <StyledInput
                                {...formik.getFieldProps("user_email")}
                                size="large"
                                customHeight="50px"
                                prefix={
                                    <StyledIconWrapper color="grey" marginright={8}>
                                        <MailOutlined />
                                    </StyledIconWrapper>
                                }
                                placeholder="Enter your email"
                            />
                        </Form.Item>

                        <StyledButton
                            type="primary"
                            htmlType="submit"
                            size="large"
                            loading={isLoading}
                            customMarginTop={8}
                        >
                            Send Reset Link
                        </StyledButton>
                    </Form>
                </form>
            </StyledFlex>
        </Modal>
    );
};