import { getDashboardAPI } from "src/services/dashboardAPI";
import React, { useEffect, useState } from "react";
import {
  Typography,
  Progress,
  List,
  Row,
  Col,
  Spin,
  Button,
  Card,
  Alert,
  Flex,
} from "antd";

import "./Dashboard.css";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
// import { StyledFlex } from "src/asserts/UI_components/Flex/flex.styled";
import { useNavigate } from "react-router";

const { Title, Text } = Typography;

type DashboardData = {
  totalOrders: number;
  completed: number;
  pending: number;
  inProgress: number;
};

type TopAsset = {
  name: string;
  efficiency: string;
};



type SummaryCardProps = {
  title: string;
  value: number | undefined;

};

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,

}) => {
  return (
    <div className="summary-card">
      <Title level={5} className="summary-card-title">
        {title}
      </Title>

      <Title level={2} className="summary-card-value">
        {value}
      </Title>
    </div>
  );
};

const Dashboard: React.FC = () => {

  const navigate = useNavigate();
  const [dashboardTitle, setDashboardTitle] = useState("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);

  const [topAssets, setTopAssets] =
    useState<TopAsset[]>([]);

  const [recentActivity, setRecentActivity] =
    useState<string[]>([]);

  const [systemAlerts, setSystemAlerts] =
    useState<string[]>([]);

  useEffect(() => {
    setDashboardTitle("Maintenance Dashboard");

    const loadDashboard = async () => {
      const cacheKey = "dashboard_data";
      const cacheTimeKey = "dashboard_data_timestamp";
      const CACHE_EXPIRATION_MS = 1000 * 60 * 60;

      const cachedData = localStorage.getItem(cacheKey);
      const cachedTime = localStorage.getItem(cacheTimeKey);
      const now = Date.now();

      if (cachedData && cachedTime && (now - parseInt(cachedTime, 10) < CACHE_EXPIRATION_MS)) {
        const parsedData = JSON.parse(cachedData);
        setDashboardData(parsedData.dashboardSummary);
        setTopAssets(parsedData.topAssets);
        setRecentActivity(parsedData.recentActivity);
        setSystemAlerts(parsedData.systemAlerts);
        setLoading(false);
      }


      try {
        const response = await getDashboardAPI();

        if (response) {
          const { dashboardSummary, topAssets, recentActivity, systemAlerts } = response;

          setDashboardData(dashboardSummary);
          setTopAssets(topAssets);
          setRecentActivity(recentActivity);
          setSystemAlerts(systemAlerts);

          localStorage.setItem(cacheKey, JSON.stringify(response));
          localStorage.setItem(cacheTimeKey, now.toString());
        }
      } catch (error) {
        ToastMessage.error("Error fetching dashboard data:");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);
  const completedPercentage = dashboardData?.totalOrders
    ? Math.round((dashboardData.completed / dashboardData.totalOrders) * 100)
    : 0;

  const pendingPercentage = dashboardData?.totalOrders
    ? Math.round((dashboardData.pending / dashboardData.totalOrders) * 100)
    : 0;

  return (
    <div className="dashboard-container">
      {loading ? (
        <Flex justify="center" align="center" className="full-height-flex">
          <Spin size="large" />
        </Flex>
      ) : (
        <>
          <Title level={2} className="dashboard-title">
            Welcome Back 👋
          </Title>

          <Text className="dashboard-subtitle">
            {dashboardTitle}
          </Text>

          {/* Summary Cards */}
          <Row gutter={[24, 24]}>

            <Col xs={24} sm={12} lg={6}>
              <SummaryCard
                title="Total Orders"
                value={dashboardData?.totalOrders}

              />
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <SummaryCard
                title="Completed"
                value={dashboardData?.completed}

              />
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <SummaryCard
                title="Pending"
                value={dashboardData?.pending}

              />
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <SummaryCard
                title="In Progress"
                value={dashboardData?.inProgress}

              />
            </Col>

          </Row>

          {/* Bottom Section */}
          <Row gutter={[24, 24]} className="dashboard-row">

            {/* Recent Activity */}
            <Col xs={24} md={24} lg={12}>
              <div className="section-card recent-activity-card">

                <Title level={4}>
                  Recent Activity
                </Title>

                <List
                  dataSource={recentActivity}
                  renderItem={(activity) => (
                    <List.Item>
                      {activity}
                    </List.Item>
                  )}
                />

              </div>
            </Col>

            {/* Quick Actions */}
            <Col xs={24} sm={12} lg={6}>
              <div className="section-card quick-actions-card">

                <Title level={4}>
                  Quick Actions
                </Title>

                <div className="quick-actions-flex">

                  <Button
                    className="action-button"
                    type="primary"
                    onClick={() => navigate("/maintenance-orders")}
                  >
                    Check Orders
                  </Button>

                  <Button
                    className="action-button"
                    type="primary"
                    onClick={() => navigate("/requests")}
                  >
                    Check Reports
                  </Button>

                  <Button
                    className="action-button"
                    type="primary"
                    onClick={() => navigate("/work-instructions")}
                  >
                    Get Instructions
                  </Button>

                </div>

              </div>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <div className="section-card orders-overview-card">

                <Title level={4}>
                  Orders Overview
                </Title>

                <div className="orders-chart-container">

                  <div className="chart-column">

                    <div className="completed-bar"></div>

                    <Text className="chart-label">
                      Completed
                    </Text>

                  </div>

                  <div className="chart-column">

                    <div className="pending-bar"></div>

                    <Text className="chart-label">
                      Pending
                    </Text>

                  </div>

                  <div className="chart-column">

                    <div className="progress-bar"></div>

                    <Text className="chart-label">
                      In Progress
                    </Text>

                  </div>

                </div>

              </div>
            </Col>

          </Row>

          {/* Maintenance Progress */}
          <Card className="maintenance-progress-card">

            <Title level={4}>
              Maintenance Progress
            </Title>

            <div className="progress-section">

              <Text>
                Completed Orders
              </Text>

              <Progress
                percent={completedPercentage}
                strokeColor="#00b96b"
                showInfo={false}
              />

            </div>

            <div className="progress-section">

              <Text>
                Pending Orders
              </Text>

              <Progress
                percent={pendingPercentage}
                strokeColor="#00b96b"
                showInfo={false}
              />

            </div>

          </Card>

          {/* Top Performing Assets + System Alerts */}
          <Row gutter={[24, 24]}>

            <Col xs={24} lg={12}>
              <Card className="assets-card">

                <Title level={4}>
                  Top Performing Assets
                </Title>

                <List
                  dataSource={topAssets}
                  renderItem={(asset) => (
                    <List.Item>

                      <Text className="asset-name">
                        {asset.name}
                      </Text>

                      <Text className="asset-efficiency">
                        {asset.efficiency} Efficiency
                      </Text>

                    </List.Item>
                  )}
                />

              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card className="alerts-card">

                <Title level={4}>
                  System Alerts
                </Title>

                <List
                  dataSource={systemAlerts}
                  renderItem={(alert) => (
                    <List.Item>

                      <Alert
                        className="styled-alert"
                        message={alert}
                        type="success"
                        showIcon
                      />

                    </List.Item>
                  )}
                />

              </Card>
            </Col>

          </Row>

        </>)
      }
    </div >
  );
};

export default Dashboard;