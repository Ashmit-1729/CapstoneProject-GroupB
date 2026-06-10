import styled from "styled-components";
import { Card } from "antd";

export const StyledMyRequestsPage = styled.div`
  width: 100%;

  margin: 0 auto;
  padding: 24px;
  box-sizing: border-box;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }

  .page-title {
    margin: 0 !important;
  }

  .filters-container {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 24px;
  }

  .filter-select {
    width: 100%;
    max-width: 280px;
  }

  .request-card {
    height: 100%;
    transition: all 0.2s ease;
  }

  .request-card:hover {
    box-shadow: 0 4px 12px rgb(0 0 0 / 12%);
  }

  .request-details {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .view-details-btn {
    padding-inline: 0;
    align-self: flex-start;
  }

  /* Tablet */

  @media (max-width: 992px) {
    padding: 20px;

    .filter-select {
      width: 240px;
    }
  }

  /* Mobile */

  @media (max-width: 768px) {
    padding: 16px;

    .page-header {
      flex-direction: column;
      align-items: stretch;
    }

    .page-header .ant-btn {
      width: 100%;
    }

    .filters-container {
      justify-content: stretch;
    }

    .filter-select {
      width: 100%;
    }

    .request-details {
      gap: 8px;
    }
  }

  /* Small Mobile */

  @media (max-width: 480px) {
    padding: 12px;

    .page-title {
      text-align: center;
    }

    .request-details {
      font-size: 14px;
    }

    .view-details-btn {
      width: 100%;
      justify-content: center;
      padding: 0;
    }
  }

  /* Ant Design fixes */

  .ant-input-number,
  .ant-select,
  .ant-picker {
    width: 100%;
  }

  .ant-modal-content {
    max-width: 100%;
  }
`;

export const StyledRequestCard = styled(Card)`
  width: 100%;
  height: 100%;
  border: 1px solid #c7c7c7;
  border-radius: 12px;
  transition: all 0.25s ease;

  &:hover {
    border-color: #9ca3af;
    box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
    transform: translateY(-2px);
  }

  .ant-card-head {
    padding: 0 20px;
    min-height: 64px;
    border-bottom: 1px solid #d1d5db;
  }

  .ant-card-head-title {
    white-space: normal;
    overflow-wrap: anywhere;
    font-size: 16px;
    font-weight: 600;
  }

  .ant-card-body {
    padding: 20px;
    height: 100%;
  }

  .ant-tag {
    margin-right: 0;
    font-weight: 500;
  }
`;