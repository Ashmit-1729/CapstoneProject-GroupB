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
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 0 20px rgba(0,185,107,0.35)";
      }}

      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 4px 16px rgba(0,0,0,0.15)";
      }}

      style={{
        background: backgroundColor,
        color: "#FFFFFF",
        padding: "16px",
        borderRadius: "20px",
        flex: "1 1 180px",
        minWidth: "180px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
    >

      <h3 style={{ color: "#FFFFFF" }}>
        {title}
      </h3>

      <h1 style={{ color: "#FFFFFF" }}>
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
        <SectionCard
          style={{
            flex: "1 1 300px",
            width: "100%",
            borderRadius: "20px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          }}
        >

          <h2>Recent Activity</h2>

          <ul
            style={{
              paddingLeft: "20px",
              fontSize: "18px",
              lineHeight: "1.8",
            }}
          >

            {recentActivity.map((activity, index) => (

              <li key={index}>
                {activity}
              </li>

            ))}

          </ul>

        </SectionCard>

        {/* Quick Actions */}
        <SectionCard
          style={{
            width: "320px",
            borderRadius: "20px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          }}
        >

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
                borderRadius: "12px",
                background: "#00b96b",
                color: "#FFFFFF",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Create Order
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "12px",
                background: "#00b96b",
                color: "#FFFFFF",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              View Reports
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "12px",
                background: "#00b96b",
                color: "#FFFFFF",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Assign Technician
            </button>

            <button
              style={{
                padding: "12px",
                border: "none",
                borderRadius: "12px",
                background: "#00b96b",
                color: "#FFFFFF",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Schedule Maintenance
            </button>

          </div>

        </SectionCard>

        <SectionCard
          style={{
            width: "320px",
            borderRadius: "20px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          }}
        >

          <h2>Orders Overview</h2>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              height: "220px",
              marginTop: "20px",
            }}
          >

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "60px",
                  height: "150px",
                  background: "#00b96b",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "#000000", marginTop: "10px" }}>
                Completed
              </p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "60px",
                  height: "100px",
                  background: "#33c98a",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "#000000", marginTop: "10px" }}>
                Pending
              </p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "60px",
                  height: "130px",
                  background: "#66d9a9",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "#000000", marginTop: "10px" }}>
                Progress
              </p>

            </div>

          </div>

        </SectionCard>

      </BottomSection>

      {/* Maintenance Progress */}
      <div
        style={{
          marginTop: "32px",
          background: "#f6ffed",
          padding: "20px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        }}
      >

        <h2 style={{ color: "#000000" }}>
          Maintenance Progress
        </h2>

        <div style={{ marginTop: "20px" }}>

          <p style={{ color: "#000000" }}>
            Completed Orders
          </p>

          <div
            style={{
              background: "#e8f5e9",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "70%",
                background: "#00b96b",
                height: "100%",
              }}
            />

          </div>

        </div>

        <div style={{ marginTop: "20px" }}>

          <p style={{ color: "#000000" }}>
            Pending Orders
          </p>

          <div
            style={{
              background: "#f6ffed",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "40%",
                background: "#00b96b",
                height: "100%",
              }}
            />

          </div>

        </div>

      </div>
      {/* Top Performing Assets + System Alerts */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          marginTop: "32px",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >

        {/* Top Performing Assets */}
        <div
          style={{
            flex: 1,
            background: "#f6ffed",
            padding: "20px",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            minWidth: "320px",
          }}
        >

          <h2 style={{ color: "#000000" }}>
            Top Performing Assets
          </h2>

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
                  background: "#f6ffed",
                  borderRadius: "16px",
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              >

                <span style={{ color: "#000000" }}>
                  {asset.name}
                </span>

                <strong style={{ color: "#00b96b" }}>
                  {asset.efficiency} Efficiency
                </strong>

              </div>

            ))}

          </div>

        </div>

        {/* System Alerts */}
        <div
          style={{
            flex: 1,
            background: "#f6ffed",
            padding: "20px",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          }}
        >

          <h2 style={{ color: "#000000" }}>
            System Alerts
          </h2>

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
                  background: "#f6ffed",
                  color: "#000000",
                  borderLeft: "6px solid #00b96b",
                  padding: "14px",
                  borderRadius: "16px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  fontWeight: "500",
                }}
              >
                {alert}
              </div>

            ))}

          </div>

        </div>

      </div>

    </DashboardContainer>
  );
};

export default Dashboard;