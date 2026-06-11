import { getDashboardAPI } from "src/services/dashboardAPI";
import React, { useEffect, useState } from "react";
import {
  Typography,
  Progress,
  List,
  Row,
  Col,
} from "antd";

import {
  DashboardContainer,
  DashboardRow,

  SummaryCardContainer,
  SummaryCardTitle,
  SummaryCardValue,

  RecentActivityCard,


  QuickActionsCard,
  ActionButton,
  QuickActionsFlex,

  OrdersOverviewCard,
  OrdersChartContainer,
  ChartColumn,
  CompletedBar,
  PendingBar,
  ProgressBar,
  ChartLabel,
  MaintenanceProgressCard,
  ProgressSection,
  AssetsCard,
  AlertsCard,
  AssetName,
  AssetEfficiency,
  StyledAlert,
  DashboardTitle,
  DashboardSubtitle,

} from "./Dashboard.styled";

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
  backgroundColor: string;
};

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  backgroundColor,
}) => {
  return (
    <SummaryCardContainer backgroundColor={backgroundColor}>
      <SummaryCardTitle>
        {title}
      </SummaryCardTitle>

      <SummaryCardValue>
        {value}
      </SummaryCardValue>
    </SummaryCardContainer>
  );
};

const Dashboard: React.FC = () => {

  const [dashboardTitle, setDashboardTitle] = useState("");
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

      const response = await getDashboardAPI();

      if (response) {

        setDashboardData(response.dashboardSummary);

        setTopAssets(response.topAssets);

        setRecentActivity(response.recentActivity);

        setSystemAlerts(response.systemAlerts);

      }

    };

    loadDashboard();

  }, []);

  return (
    <DashboardContainer>

      <DashboardTitle level={2}>
        Welcome Back 👋
      </DashboardTitle>

      <DashboardSubtitle>
        {dashboardTitle}
      </DashboardSubtitle>

      {/* Summary Cards */}
      <Row gutter={[24, 24]}>

        <Col xs={24} sm={12} lg={6}>
          <SummaryCard
            title="Total Orders"
            value={dashboardData?.totalOrders}
            backgroundColor="#00b96b"
          />
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <SummaryCard
            title="Completed"
            value={dashboardData?.completed}
            backgroundColor="#00b96b"
          />
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <SummaryCard
            title="Pending"
            value={dashboardData?.pending}
            backgroundColor="#00b96b"
          />
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <SummaryCard
            title="In Progress"
            value={dashboardData?.inProgress}
            backgroundColor="#00b96b"
          />
        </Col>

      </Row>

      {/* Bottom Section */}
      <DashboardRow gutter={[24, 24]}>

        {/* Recent Activity */}
        <Col xs={24} md={24} lg={12}>
          <RecentActivityCard>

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

          </RecentActivityCard>
        </Col>

        {/* Quick Actions */}
        <Col xs={24} sm={12} lg={6}>
          <QuickActionsCard>

            <Title level={4}>
              Quick Actions
            </Title>

            <QuickActionsFlex
              vertical
              gap={12}
            >

              <ActionButton type="primary">
                Create Order
              </ActionButton>

              <ActionButton type="primary">
                View Reports
              </ActionButton>

              <ActionButton type="primary">
                Assign Technician
              </ActionButton>

              <ActionButton type="primary">
                Schedule Maintenance
              </ActionButton>

            </QuickActionsFlex>

          </QuickActionsCard>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <OrdersOverviewCard>

            <Title level={4}>
              Orders Overview
            </Title>

            <OrdersChartContainer>

              <ChartColumn>

                <CompletedBar />

                <ChartLabel>
                  Completed
                </ChartLabel>

              </ChartColumn>

              <ChartColumn>

                <PendingBar />

                <ChartLabel>
                  Pending
                </ChartLabel>

              </ChartColumn>

              <ChartColumn>

                <ProgressBar />

                <ChartLabel>
                  In Progress
                </ChartLabel>

              </ChartColumn>

            </OrdersChartContainer>

          </OrdersOverviewCard>
        </Col>
      </DashboardRow>

      {/* Maintenance Progress */}
      {/* Maintenance Progress */}
      <MaintenanceProgressCard>

        <Title level={4}>
          Maintenance Progress
        </Title>

        <ProgressSection>

          <Text>
            Completed Orders
          </Text>

          <Progress
            percent={70}
            strokeColor="#00b96b"
            showInfo={false}
          />

        </ProgressSection>

        <ProgressSection>

          <Text>
            Pending Orders
          </Text>

          <Progress
            percent={40}
            strokeColor="#00b96b"
            showInfo={false}
          />

        </ProgressSection>

      </MaintenanceProgressCard>

      {/* Top Performing Assets + System Alerts */}
      <Row gutter={[24, 24]}>

        <Col xs={24} lg={12}>
          <AssetsCard>

            <Title level={4}>
              Top Performing Assets
            </Title>

            <List
              dataSource={topAssets}
              renderItem={(asset) => (
                <List.Item>

                  <AssetName>
                    {asset.name}
                  </AssetName>

                  <AssetEfficiency>
                    {asset.efficiency} Efficiency
                  </AssetEfficiency>

                </List.Item>
              )}
            />

          </AssetsCard>
        </Col>

        <Col xs={24} lg={12}>
          <AlertsCard>

            <Title level={4}>
              System Alerts
            </Title>

            <List
              dataSource={systemAlerts}
              renderItem={(alert) => (
                <List.Item>

                  <StyledAlert
                    message={alert}
                    type="success"
                    showIcon
                  />

                </List.Item>
              )}
            />

          </AlertsCard>
        </Col>

      </Row>


    </DashboardContainer>
  );
};

export default Dashboard;