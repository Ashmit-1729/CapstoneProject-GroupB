import React, { useState, useEffect } from "react";
import { Modal, Upload, Button, Avatar, Flex } from "antd";
import { UserOutlined, UploadOutlined } from "@ant-design/icons";

interface ProfilePicUploadModalProps {
    isOpen: boolean;
    currentImage?: string;
    onCancel: () => void;
    onSave: (base64Image: string) => Promise<void>;
}

export const ProfilePicUploadModal: React.FC<ProfilePicUploadModalProps> = ({
    isOpen,
    currentImage,
    onCancel,
    onSave,
}) => {
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string>("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setAvatarFile(null);
            setAvatarPreview("");
        }
    }, [isOpen]);

    const handleFileSelect = (file: File) => {
        setAvatarFile(file);
        const reader = new FileReader();
        reader.onload = (e) => setAvatarPreview(e.target?.result as string);
        reader.readAsDataURL(file);
        return false;
    };

    const handleSaveClick = async () => {
        if (!avatarPreview) return;
        setIsSaving(true);
        try {
            await onSave(avatarPreview);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Modal
            title="Update Profile Picture"
            open={isOpen}
            onCancel={onCancel}
            onOk={handleSaveClick}
            okText="Save Picture"
            okButtonProps={{ disabled: !avatarFile, loading: isSaving }}
            destroyOnHidden
        >
            <Flex wrap justify="center" align="center">
                <Avatar
                    size={120}
                    src={avatarPreview || currentImage}
                    icon={<UserOutlined />}
                />

                <Upload
                    maxCount={1}
                    showUploadList={false}
                    beforeUpload={handleFileSelect}
                    accept="image/*"
                >
                    <Button icon={<UploadOutlined />}>Select New Image</Button>
                </Upload>
            </Flex>
        </Modal>
    );
};