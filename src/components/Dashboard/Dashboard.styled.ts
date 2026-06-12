import styled from "styled-components";
import {
    Button,
    Flex,
    Typography,
    Card,
    Alert,
    Row,
} from "antd";

export const DashboardContainer = styled.div`
  padding: 32px;
  background: #f6ffed;
  min-height: 100vh;
`;

export const SummaryCardsWrapper = styled.div`
  margin-top: 24px;
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
`;

export const CardContainer = styled.div<{ backgroundColor: string }>`
  background: ${(props) => props.backgroundColor};
  color: #ffffff;
  padding: 20px;
  border-radius: 20px;
  width: 220px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
`;

export const BottomSection = styled.div`
  margin-top: 32px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
`;

export const SectionCard = styled.div`
  background: #f6ffed;
  color: #000000;
  padding: 20px;
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.08);

  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;
export const SummaryCardContainer = styled.div<{ backgroundColor: string }>`
  background: ${(props) => props.backgroundColor};
  color: #ffffff;
  padding: 16px;
  border-radius: 20px;
  flex: 1 1 180px;
  min-width: 180px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  cursor: pointer;
  margin-top: 20px;

  &:hover {
    box-shadow: 0 0 20px rgba(0, 185, 107, 0.35);
  }
`;

export const SummaryCardTitle = styled.h3`
  color: #ffffff;
`;

export const SummaryCardValue = styled.h1`
  color: #ffffff;
`;
export const QuickActionsCard = styled(SectionCard)`
  width: 100%;
`;

export const ActionButton = styled(Button)`
  height: 48px;
  border-radius: 12px !important;
  background: #00b96b !important;
  color: #ffffff !important;
  font-weight: 600;
  border: none;
`;

export const QuickActionsFlex = styled(Flex)`
  margin-top: 16px;
`;
export const RecentActivityCard = styled(SectionCard)`
  flex: 1 1 300px;
  width: 100%;
`;

export const ActivityList = styled.ul`
  padding-left: 20px;
  font-size: 18px;
  line-height: 1.8;
`;
export const OrdersOverviewCard = styled(SectionCard)`
  width: 100%;
`;

export const OrdersChartContainer = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 220px;
  margin-top: 20px;
`;

export const ChartColumn = styled.div`
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const CompletedBar = styled.div`
  width: 60px;
  height: 150px;
  background: #00b96b;
  border-radius: 10px 10px 0 0;
`;

export const PendingBar = styled.div`
  width: 60px;
  height: 100px;
  background: #33c98a;
  border-radius: 10px 10px 0 0;
`;

export const ProgressBar = styled.div`
  width: 60px;
  height: 130px;
  background: #66d9a9;
  border-radius: 10px 10px 0 0;
`;
export const ChartLabel = styled(Typography.Text)`
  color: #000000 !important;
  margin-top: 10px;
  display: block;
  white-space: nowrap;
`;

export const MaintenanceProgressCard = styled(Card)`
  margin-top: 32px;
  border-radius: 20px !important;
  margin-bottom: 32px;
`;

export const ProgressSection = styled.div`
  margin-top: 20px;
`;
export const AssetsAlertsContainer = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 32px;
  align-items: flex-start;
  flex-wrap: wrap;
`;

export const AssetsCard = styled(Card)`
  width: 100%;
  border-radius: 20px !important;
`;

export const AlertsCard = styled(Card)`
  flex: 1;
  border-radius: 20px !important;
`;

export const AssetName = styled(Typography.Text)`
  color: #000000;
`;

export const AssetEfficiency = styled(Typography.Text)`
  color: #00b96b !important;
  font-weight: 600;
`;

export const StyledAlert = styled(Alert)`
  border-radius: 16px;
`;
export const DashboardTitle = styled(Typography.Title)`
  color: #000000 !important;
`;

export const DashboardSubtitle = styled(Typography.Text)`
  color: #000000 !important;
`;
export const DashboardRow = styled(Row)`
  margin-top: 32px;
`;


