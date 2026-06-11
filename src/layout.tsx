import "./layout.css";
import React, { useEffect, useState } from "react";
import {
  ProductOutlined,
  PartitionOutlined,
  GoldOutlined,
  DashboardOutlined,
  IdcardOutlined,
  TransactionOutlined,
  CodepenOutlined,
  ContainerOutlined,
  ScheduleOutlined,
  SolutionOutlined,
  ExceptionOutlined,
} from "@ant-design/icons";
import { Breadcrumb, Drawer, Flex, Image, Layout, Menu, Spin, theme, Typography } from "antd";
import AppHeader from "./utils/AppHeader/app-header";
import { useAppContext } from "./context/appContext";
import { UserSummary } from "./interfaces/summaryInterface";
import { allAllowedServices } from "./utils/constants";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastMessage } from "./asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { getSummaryAPI } from "./api";
import { authService } from "./services/authService";
import { StyledLogo } from "./asserts/UI_components/Logo/logo.styled";

const { Content, Footer, Sider } = Layout;
const { Text } = Typography

interface AppLayoutProps {
  children: React.ReactNode;
}
const routeMap: Record<string, string> = {
  Dashboard: "/",
  "Maintenance Orders": "/maintenance-orders",
  "Work Instructions": "/work-instructions",
  "My Requests": "/requests",
  Profile: "/profile",
};

const pathToMenuKey: Record<string, string> = {
  "/": "Dashboard",
  "/maintenance-orders": "Maintenance Orders",
  "/work-instructions": "Work Instructions",
  "/requests": "My Requests",
  "/profile": "Profile",
};

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { userDetails, isMobile, setUserDetails } = useAppContext();
  const [userServices, setUserServices] = useState<UserSummary["services"] | null>(userDetails?.services);
  const [collapsed, setCollapsed] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [selectedKey, setSelectedKey] = useState("");
  const routerLocation = useLocation();
  const isUserEmpty = !userDetails || Object.keys(userDetails).length === 0;
  const [isFetching, setIsFetching] = useState(isUserEmpty);

  type Service = (typeof allAllowedServices)[number];
  const navigate = useNavigate();
  const iconMapping: Record<Service, React.ReactNode> = {
    "Manage Machines 3D": <CodepenOutlined />,
    "Maintenance Orders": <ScheduleOutlined />,
    "Work Instructions": <SolutionOutlined />,
    Procurement: <ExceptionOutlined />,
    Reports: <ContainerOutlined />,
    Services: <ProductOutlined />,
    Analytics: <PartitionOutlined />,
    Profile: <IdcardOutlined />,
    Events: <GoldOutlined />,
    Dashboard: <DashboardOutlined />,
    Notifications: <IdcardOutlined />,
    "My Requests": <IdcardOutlined />,
    Rewards: <TransactionOutlined />,
  };
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  function generateSideMenuItems(
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
  ) {
    return {
      key,
      label,
      icon,
    };
  }

  useEffect(() => {
    const fetchSummary = async () => {
      const sessionId = authService.getSessionToken();

      if (!sessionId) {
        setIsFetching(false);
        navigate("/");
        return;
      }

      try {
        const summaryResponse = await getSummaryAPI(sessionId);

        if (summaryResponse?.userSummary && Object.keys(summaryResponse.userSummary).length > 0) {
          setUserDetails(summaryResponse.userSummary);
          sessionStorage.setItem("userDetails", JSON.stringify(summaryResponse.userSummary));
        } else {
          ToastMessage.error("Session expired. Please log in again.", 3);
          navigate("/");
        }
      } catch (error) {
        ToastMessage.error("Failed to restore session. Please try again.", 3);
        navigate("/");
      } finally {
        setIsFetching(false);
      }
    };

    const checkEmpty = !userDetails || Object.keys(userDetails).length === 0;
    if (checkEmpty) {
      fetchSummary();
    } else {
      setIsFetching(false);
    }
  }, [userDetails, navigate]);

  useEffect(() => {
    setUserServices(userDetails?.services);
  }, [userDetails?.services]);

  const servicesFromDB = [
    ...(userServices?.includes("Dashboard") ? ["Dashboard"] : []),
    ...(userServices ?? []).filter(
      (service) => service !== "Dashboard",
    ),
  ];
  const items = servicesFromDB
    ?.filter((service: string) => allAllowedServices?.includes(service)) // Only include allowed services
    .map((service, index) =>
      generateSideMenuItems(service, service, iconMapping[service as Service]),
    );

  const { setIsMobile } = useAppContext();
  // Detect screen size to toggle mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // Mobile view for width <= 768px
    };
    handleResize(); // Set initially
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setSelectedKey(pathToMenuKey[routerLocation.pathname] || "");
  }, [routerLocation.pathname]);

  const handleMenuClick = (e: any) => {
    const path = routeMap[e.key];

    if (path) {
      navigate(path);
      setSelectedKey(e.key);
    }

    setOpenMobileMenu(false);
  };

  const sideMenuList = () => {
    return (
      <Menu
        theme="dark"
        selectedKeys={[selectedKey]}
        defaultSelectedKeys={["Dashboard"]}
        mode="inline"
        items={items ?? []}
        onClick={handleMenuClick}
      />
    );
  };

  if (isFetching) {
    return (
      <Flex justify="center" align="center" style={{ height: "100vh", width: "100vw" }}>
        <Spin size="large" tip="Restoring previous state" />
      </Flex>
    );
  }

  return (
    <Layout className="app-layout">
      <AppHeader
        setOpenMobileMenu={setOpenMobileMenu}
        openMobileMenu={openMobileMenu}
      />
      <Layout>
        {isMobile ? (
          <Drawer
            placement="left"
            closable
            onClose={() => setOpenMobileMenu(false)}
            open={openMobileMenu}
            classNames={{
              header: "mobile-drawer-header",
              body: "mobile-drawer-body",
            }}
            closeIcon={<span className="mobile-drawer-close-icon">✕</span>}
          >
            {sideMenuList()}
          </Drawer>
        ) : (
          <Sider
            className="app-sider"
            collapsible
            collapsed={collapsed}
            onCollapse={(value) => setCollapsed(value)}
          >
            <div className="demo-logo-vertical" />
            {sideMenuList()}
          </Sider>
        )}
        <Layout className="app-main-layout">
          <Content className="app-content">
            {/* TODO dynamic breadcrumb */}
            {/* <Breadcrumb style={{ margin: "16px 0" }}>
              <Breadcrumb.Item>Services</Breadcrumb.Item>
              <Breadcrumb.Item>Overview</Breadcrumb.Item>
            </Breadcrumb> */}
            <div
              className="app-content-container"
              style={{
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
              }}
            >
              {children}
            </div>
          </Content>
          <Footer className="app-footer">
            <Flex align="center" justify="center" gap="small">
              <StyledLogo
                src="/icons/deloittelogo-small.svg"
                width="30px"
                height="30px"
                backgroundColor="black"
                borderRadius={5}
                customPadding="4px"
              />

              <Text type="secondary">
                Deloitte. © {new Date().getFullYear()}
              </Text>
            </Flex>
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
