import styled from "styled-components";

export const DashboardContainer = styled.div`
  padding: 32px;
  background: #0b0f19;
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
  color: white;
  padding: 20px;
  border-radius: 12px;
  width: 220px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;
export const BottomSection = styled.div`
  margin-top: 32px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
`;
export const SectionCard = styled.div`
  background: #111827;
  color: white;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.15);

  box-shadow: 0 0 12px rgba(255, 255, 255, 0.12);
  transition: all 0.3s ease;

&:hover {
  transform: translateY(-5px);
}

`;