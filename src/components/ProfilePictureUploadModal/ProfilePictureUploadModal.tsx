import React, { useState, useEffect } from "react";
import { Modal, Upload, Button, Avatar, Flex, Input, Tabs, Badge } from "antd";
import { UserOutlined, UploadOutlined, LinkOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { StyledAvatar } from "src/asserts/UI_components/Avatar/avatar.styled";
import { StyledTabs } from "src/asserts/UI_components/Tabs/tabs.styled";
import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";

interface ProfilePicUploadModalProps {
    isOpen: boolean;
    currentImage: string | null | undefined;
    onCancel: () => void;
    onSave: (image_link: string) => Promise<void>;
}

export const ProfilePicUploadModal: React.FC<ProfilePicUploadModalProps> = ({
    isOpen,
    currentImage,
    onCancel,
    onSave,
}) => {
    const [avatarFile, setAvatarFile] = useState<string>("");
    const [activeTab, setActiveTab] = useState<string>("upload");
    const [avatarPreview, setAvatarPreview] = useState<string | undefined | null>("");
    const [imageUrlInput, setImageUrlInput] = useState<string>("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setAvatarPreview(currentImage ?? null);
            setAvatarFile("");
            setImageUrlInput("");
            setActiveTab("upload");
        }
    }, [isOpen, currentImage]);

    const handleFileSelect = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const link = e.target?.result as string;
            setAvatarPreview(link);
            setAvatarFile(link);
        };
        reader.readAsDataURL(file);
        return false;
    };

    const handleRemovePicture = () => {
        setAvatarPreview(null);
        setAvatarFile("");
        setImageUrlInput("");
    };

    const handleTabChange = (key: string) => {
        setActiveTab(key);
        if (key === "upload" && avatarFile) {
            setAvatarPreview(avatarFile);
        }
        if (key === "url" && imageUrlInput) {
            setAvatarPreview(imageUrlInput);
        }
    };

    const handleSaveClick = async () => {
        setIsSaving(true);
        try {
            await onSave(avatarPreview ?? "");
        } finally {
            setIsSaving(false);
        }
    };

    const hasChanged = avatarPreview !== (currentImage || "");

    return (
        <Modal
            title="Update Profile Picture"
            open={isOpen}
            onCancel={onCancel}
            onOk={handleSaveClick}
            okText="Save Picture"
            okButtonProps={{ loading: isSaving, disabled: !hasChanged }}
            destroyOnClose
        >
            <StyledFlex wrap justify="center" align="center" vertical customWidth="100%">
                <Badge
                    count={
                        avatarPreview ? (
                            <Button
                                type="primary"
                                danger
                                shape="circle"
                                icon={<CloseCircleOutlined />}
                                size="small"
                                onClick={handleRemovePicture}
                            />
                        ) : null
                    }
                    offset={[-12, 100]}
                >
                    <StyledAvatar
                        size={120}
                        src={avatarPreview}
                        icon={<UserOutlined />}
                        customMarginBottom={16}
                    />
                </Badge>

                <StyledTabs
                    customWidth="100%"
                    activeKey={activeTab}
                    onChange={handleTabChange}
                    items={[
                        {
                            key: "upload",
                            label: "Upload File",
                            children: (
                                <StyledFlex vertical justify="center" align="center" gap="small" customPadding="16px 0">                                    <Upload
                                    maxCount={1}
                                    showUploadList={false}
                                    beforeUpload={handleFileSelect}
                                    accept="image/*"
                                >
                                    <Button icon={<UploadOutlined />}>Select Local Image</Button>
                                </Upload>
                                </StyledFlex>
                            ),
                        },
                        {
                            key: "url",
                            label: "Image URL",
                            children: (
                                <StyledFlex customPadding="16px 0px">
                                    <Input
                                        placeholder="Paste image web address (https://...)"
                                        prefix={<LinkOutlined />}
                                        value={imageUrlInput}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setImageUrlInput(val);
                                            setAvatarPreview(val);
                                        }}
                                        size="large"
                                    />
                                </StyledFlex>
                            ),
                        },
                    ]}
                />
            </StyledFlex>
        </Modal>
    );
};