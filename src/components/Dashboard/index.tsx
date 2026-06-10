import { getDashboardAPI } from "src/services/dashboardAPI";
import React, { useEffect, useState } from "react";
import { Typography } from "antd";
import {
  DashboardContainer,
  SummaryCardsWrapper,
  BottomSection,
  SectionCard,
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

    <div
      style={{
        background: backgroundColor,
        color: "white",
        padding: "20px",
        borderRadius: "30px",
        width: "220px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >

      <h3 style={{ color: "white" }}>
        {title}
      </h3>

      <h1 style={{ color: "white" }}>
        {value}
      </h1>

    </div>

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

      <Title level={2}>
        Welcome Back 👋
      </Title>

      <Text type="secondary">
        {dashboardTitle}
      </Text>

      {/* Summary Cards */}
      <SummaryCardsWrapper>

        <SummaryCard
          title="Total Orders"
          value={dashboardData?.totalOrders}
          backgroundColor="#1677ff"
        />

        <SummaryCard
          title="Completed"
          value={dashboardData?.completed}
          backgroundColor="#13c2c2"
        />

        <SummaryCard
          title="Pending"
          value={dashboardData?.pending}
          backgroundColor="#fa8c16"
        />

        <SummaryCard
          title="In Progress"
          value={dashboardData?.inProgress}
          backgroundColor="#722ed1"
        />

      </SummaryCardsWrapper>

      {/* Bottom Section */}
      <BottomSection>



        {/* Recent Activity */}
        <SectionCard style={{ minWidth: "500px" }}>

          <h2>Recent Activity</h2>

          <ul style={{ paddingLeft: "20px" }}>

            {recentActivity.map((activity, index) => (

              <li key={index}>
                {activity}
              </li>

            ))}

          </ul>

        </SectionCard>

        {/* Quick Actions */}
        <SectionCard style={{ width: "320px" }}>

          <h2>Quick Actions</h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "16px",
            }}
          >

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#1677ff",
                color: "white",
                cursor: "pointer",
              }}
            >
              Create Order
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#13c2c2",
                color: "white",
                cursor: "pointer",
              }}
            >
              View Reports
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#fa8c16",
                color: "white",
                cursor: "pointer",
              }}
            >
              Assign Technician
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#52c41a",
                color: "white",
                cursor: "pointer",
              }}
            >
              Schedule Maintenance
            </button>

          </div>

        </SectionCard>

      </BottomSection>

      {/* Maintenance Progress */}
      <div
        style={{
          marginTop: "32px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >

        <h2>Maintenance Progress</h2>

        <div style={{ marginTop: "20px" }}>

          <p>Completed Orders</p>

          <div
            style={{
              background: "#f0f0f0",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "70%",
                background: "#52c41a",
                height: "100%",
              }}
            />

          </div>

        </div>

        <div style={{ marginTop: "20px" }}>

          <p>Pending Orders</p>

          <div
            style={{
              background: "#f0f0f0",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "40%",
                background: "#faad14",
                height: "100%",
              }}
            />

          </div>

        </div>

      </div>
      {/* Orders Overview Chart */}
      <div
        style={{
          marginTop: "32px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >

        <h2>Orders Overview</h2>

        <div style={{ marginTop: "20px" }}>


          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: "40px",
              height: "250px",
              padding: "20px",
            }}
          >

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "80px",
                  height: "170px",
                  background: "#52c41a",
                  borderRadius: "8px 8px 0 0",
                }}
              />

              <p>Completed</p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "80px",
                  height: "90px",
                  background: "#faad14",
                  borderRadius: "8px 8px 0 0",
                }}
              />

              <p>Pending</p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "80px",
                  height: "120px",
                  background: "#1677ff",
                  borderRadius: "8px 8px 0 0",
                }}
              />

              <p>In Progress</p>

            </div>

          </div>

        </div>

      </div>



      {/* Top Performing Assets */}
      <div
        style={{
          marginTop: "32px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >

        <h2>Top Performing Assets</h2>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >

          {topAssets.map((asset, index) => (

            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px",
                background: "#f5f5f5",
                borderRadius: "8px",
              }}
            >

              <span>{asset.name}</span>

              <strong style={{ color: "#1677ff" }}>
                {asset.efficiency} Efficiency
              </strong>

            </div>

          ))}

        </div>

      </div>
      {/* System Alerts */}
      {/* System Alerts */}
      <div
        style={{
          marginTop: "32px",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >

        <h2>System Alerts</h2>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >

          {systemAlerts.map((alert, index) => (

            <div
              key={index}
              style={{
                background: "#fffbe6",
                borderLeft: "6px solid #faad14",
                padding: "14px",
                borderRadius: "8px",
              }}
            >
              {alert}
            </div>

          ))}

        </div>

      </div>

    </DashboardContainer>
  );
};

export default Dashboard;