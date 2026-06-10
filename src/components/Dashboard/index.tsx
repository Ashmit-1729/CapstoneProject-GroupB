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
          "0 0 20px rgba(102,179,255,0.35)";
      }}

      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 2px 8px rgba(0,0,0,0.1)";
      }}
      style={{
        background: backgroundColor,
        color: "white",
        padding: "16px",
        borderRadius: "20px",
        width: "180px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        cursor: "pointer",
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

      <Title level={2} style={{ color: "white" }}>
        Welcome Back 👋
      </Title>

      <Text style={{ color: "#b0b3b8" }}>
        {dashboardTitle}
      </Text>

      {/* Summary Cards */}
      <SummaryCardsWrapper>

        <SummaryCard
          title="Total Orders"
          value={dashboardData?.totalOrders}
          backgroundColor="#003366"
        />

        <SummaryCard
          title="Completed"
          value={dashboardData?.completed}
          backgroundColor="#003366"
        />

        <SummaryCard
          title="Pending"
          value={dashboardData?.pending}
          backgroundColor="#003366"
        />

        <SummaryCard
          title="In Progress"
          value={dashboardData?.inProgress}
          backgroundColor="#003366"
        />

      </SummaryCardsWrapper>

      {/* Bottom Section */}
      <BottomSection>



        {/* Recent Activity */}
        <SectionCard style={{ minWidth: "400px" }}>

          <h2>Recent Activity</h2>

          <ul
            style={{
              paddingLeft: "20px",
              fontSize: "20px",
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
                background: " #86bc25",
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
        <SectionCard style={{ width: "320px" }}>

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
                  background: "#1677ff",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "white", marginTop: "10px" }}>
                Completed
              </p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "60px",
                  height: "100px",
                  background: "#3399ff",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "white", marginTop: "10px" }}>
                Pending
              </p>

            </div>

            <div style={{ textAlign: "center" }}>

              <div
                style={{
                  width: "60px",
                  height: "130px",
                  background: "#66b3ff",
                  borderRadius: "10px 10px 0 0",
                }}
              />

              <p style={{ color: "white", marginTop: "10px" }}>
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
          background: "#111827",
          padding: "20px",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 0 12px rgba(255,255,255,0.12)",
        }}
      >

        <h2 style={{ color: "white" }}>
          Maintenance Progress
        </h2>

        <div style={{ marginTop: "20px" }}>

          <p style={{ color: "white" }}>
            Completed Orders
          </p>

          <div
            style={{
              background: "#1f2937",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "70%",
                background: "#86bc2f",
                height: "100%",
              }}
            />

          </div>

        </div>

        <div style={{ marginTop: "20px" }}>

          <p style={{ color: "white" }}>
            Pending Orders
          </p>

          <div
            style={{
              background: "#1f2937",
              borderRadius: "10px",
              overflow: "hidden",
              height: "20px",
            }}
          >

            <div
              style={{
                width: "40%",
                background: "#86bc2f",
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
        }}
      >

        {/* Top Performing Assets */}
        <div
          style={{
            flex: 1,
            background: "#111827",
            padding: "20px",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 0 12px rgba(255,255,255,0.12)",
          }}
        >

          <h2 style={{ color: "white" }}>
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
                  background: "#1e3a5f",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >

                <span style={{ color: "white" }}>
                  {asset.name}
                </span>

                <strong style={{ color: "#66b3ff" }}>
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
            background: "#111827",
            padding: "20px",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "0 0 12px rgba(255,255,255,0.12)",
          }}
        >

          <h2 style={{ color: "white" }}>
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
                  background: "#1e3a5f",
                  color: "white",
                  borderLeft: "6px solid #66b3ff",
                  padding: "14px",
                  borderRadius: "10px",
                  boxShadow: "0 0 10px rgba(255,255,255,0.15)",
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