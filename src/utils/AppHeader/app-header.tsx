import React from "react";
import { useNavigate } from "react-router-dom";
import "./app-header.css";
import {
  UserOutlined,
  BellOutlined,
  MenuOutlined,
  OpenAIOutlined,
} from "@ant-design/icons";
import { Header } from "antd/es/layout/layout";
import { Button, Flex, Switch } from "antd";
import { useTheme } from "../../../src/theme/antdTheme";
import { Avatar } from "antd";
import { useAppContext } from "src/context/appContext";
import CustomPopover from "src/asserts/UI_components/PooverComponent/popver.styled";
import { Logout } from "src/services/logoutAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { StyledAvatar } from "src/asserts/UI_components/Avatar/avatar.styled";


// TODO: Required?
const size = {
  mobileL: "320px",
  tablet: "768px",
  laptop: "1024px",
  laptopL: "1440px",
  desktop: "2560px",
};

export const device = {
  mobileL: `(min-width: ${size.mobileL})`,
  tablet: `(min-width: ${size.tablet})`,
  laptop: `(min-width: ${size.laptop})`,
  laptopL: `(min-width: ${size.laptopL})`,
  desktop: `(min-width: ${size.desktop})`,
  desktopL: `(min-width: ${size.desktop})`,
};

// const items = new Array(6).fill(null).map((_, index) => ({
//   key: index + 1,
//   label: `nav ${index + 1}`,
// }));

const AppHeader = (props: any) => {
  const { toggleTheme } = useTheme();
  const { setOpenMobileMenu, openMobileMenu } = props;
  const { userDetails, isMobile, setOpenProfile, setUserDetails } = useAppContext();

  const ProfilePopoverContent = () => {
    const navigate = useNavigate();

    const onLogoutClick = async () => {
      const result: boolean = await Logout();
      if (result === true) {
        navigate("/")
        setUserDetails(null);
      }
      else {
        ToastMessage.error("Couldn't log out!")
      }
    }
    const onEditClick = async () => {
        navigate("/profile")
    }

    return (
      <div style={{ padding: "8px" }}>
        <Flex vertical align="center" justify="center" gap="large">
          <StyledAvatar
            size={80}
            src={userDetails?.img}
            icon={<UserOutlined />}
            customMarginBottom={16}
          />
          <Flex align="center" justify="center" gap="small">
            <Button  type="primary" onClick={onEditClick}>
              Edit Profile
            </Button>
            <Button danger type="primary" onClick={onLogoutClick}>
              Logout
            </Button>
          </Flex>
        </Flex>
      </div>
    );
  };

  return (
    <>
      <Header
        className="app-header"
      >
        <div className="demo-logo">
          {isMobile && (
            <div
              style={{
                display: "inline-block",
                position: "relative",
                bottom: 8,
                right: 26,
              }}
            >
              <Avatar
                icon={<MenuOutlined />}
                onClick={() => setOpenMobileMenu(!openMobileMenu)}
              />
            </div>
          )}
          {/* <Avatar
            size={"large"}
            icon={<OpenAIOutlined />}
            onClick={() => setOpenMobileMenu(!openMobileMenu)}
          /> */}
          <div style={{ display: "inline-block", marginTop: 16 }}>
            <img
              src="/icons/deloittelogo.svg"
              alt="Deloitte"
              style={{ height: "24px" }}
            />
          </div>
        </div>
        {/* <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["2"]}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        /> */}
        <div>
          <CustomPopover
            content={<ProfilePopoverContent />}
            title={"Hi " + userDetails?.user_first_name}
            trigger="hover"
            placement="bottom"
          >
            <Avatar
              style={{ cursor: "pointer" }}
              icon={<UserOutlined />}
              onClick={() => setOpenProfile(true)}
            />
          </CustomPopover>
          {/* <CustomPopover
            content={<div>This is a helpful popover message.</div>}
            title={"Notifications"}
            trigger="hover"
            placement="bottom"
          >
            <Avatar style={{ cursor: "pointer" }} icon={<BellOutlined />} />
          </CustomPopover> */}
          {/* <Switch onChange={toggleTheme} /> */}
        </div>
      </Header>
    </>
  );
};

export default AppHeader;
