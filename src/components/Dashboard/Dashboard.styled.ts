import styled from "styled-components";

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