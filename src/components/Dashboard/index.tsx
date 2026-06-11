import { getDashboardAPI } from "src/services/dashboardAPI";
import React, { useEffect, useState } from "react";
import {
  Typography,
  Progress,
  List,
  Alert,
} from "antd";

import {
  DashboardContainer,
  SummaryCardsWrapper,
  BottomSection,
  SectionCard,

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
  AssetsAlertsContainer,
  AssetsCard,
  AlertsCard,
  AssetName,
  AssetEfficiency,
  StyledAlert,
  ActivityList,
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

type DashboardResponse = {
  dashboardSummary: DashboardData;
  topAssets: TopAsset[];
  recentActivity: string[];
  systemAlerts: string[];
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

      <Title level={2} style={{ color: "#000000" }}>
        Welcome Back 👋
      </Title>

      <Text style={{ color: "#000000" }}>
        {dashboardTitle}
      </Text>

      {/* Summary Cards */}
      <SummaryCardsWrapper>

        <SummaryCard
          title="Total Orders"
          value={dashboardData?.totalOrders}
          backgroundColor="#00b96b"
        />

        <SummaryCard
          title="Completed"
          value={dashboardData?.completed}
          backgroundColor="#00b96b"
        />

        <SummaryCard
          title="Pending"
          value={dashboardData?.pending}
          backgroundColor="#00b96b"
        />

        <SummaryCard
          title="In Progress"
          value={dashboardData?.inProgress}
          backgroundColor="#00b96b"
        />

      </SummaryCardsWrapper>

      {/* Bottom Section */}
      <BottomSection>

        {/* Recent Activity */}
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

        {/* Quick Actions */}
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
      </BottomSection>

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
      <AssetsAlertsContainer>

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

      </AssetsAlertsContainer>


    </DashboardContainer>
  );
};

export default Dashboard;