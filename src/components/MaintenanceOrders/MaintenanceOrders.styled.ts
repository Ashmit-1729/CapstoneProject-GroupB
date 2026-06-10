import styled from 'styled-components';

export const OrdersContainer = styled.div`
  padding: 24px;
`;

export const FilterWrapper = styled.div`
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const StyledSelect = styled.div`
  width: 200px;
`;

export const StyledCard = styled.div`
  .ant-card {
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    min-height: 180px;
    transition: transform 0.2s ease;
  }

  .ant-card:hover {
    transform: scale(1.02);
  }

  p {
    margin-bottom: 8px;
  }
`;