import styled from "styled-components";

export const StyledProfilePage = styled.div`
  padding: 24px;

  .section-card {
    border-radius: 12px;
    margin-bottom: 24px;
    border: 1px solid rgba(0, 0, 0, 0.2);
  }

  .section-card .ant-card-head {
    min-height: 52px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
  }

  .section-card .ant-card-head-title {
    font-size: 16px;
    font-weight: 600;
  }

  .section-card .ant-card-body {
    padding: 20px;
  }

  .ant-form-item {
    margin-bottom: 18px;
  }

  .ant-form-item-label > label {
    font-weight: 600;
    color: #262626;
  }

  .ant-input,
  .ant-input-affix-wrapper,
  .ant-select,
  .ant-select-selector {
    border-radius: 8px !important;
    background-color: white;
  }

  .ant-input:focus,
  .ant-input-focused,
  .ant-input-affix-wrapper-focused {
    box-shadow: none;
  }

  /* ==========================
     PROFILE SIDEBAR
     ========================== */

  .profile-sidebar {
    position: sticky;
    top: 24px;
    border-radius: 12px;
    border: 1px solid rgba(0, 0, 0, 0.2);
  }

  .profile-sidebar-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    
  }

  .profile-user-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .profile-user-info {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .profile-avatar {
    margin-top: 8px;
  }

  .profile-name {
    margin-bottom: 0 !important;
  }

  .profile-email {
    word-break: break-word;
  }

  .profile-actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 16px;
  }

  .profile-meta {
    width: 100%;
    margin-top: 8px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
  }

  .profile-meta-item {
    display: flex;
    flex-direction: column;
    margin-bottom: 12px;
  }

  .meta-label {
    margin-bottom: 4px;
    font-size: 12px;
    color: #8c8c8c;
  }

  .meta-value {
    font-weight: 500;
  }


  /* ==========================
     TABLET (sm/md)
     ========================== */

  @media (max-width: 991px) {
    padding: 16px;

    .profile-sidebar {
      position: static;
    }

    .profile-sidebar-content {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }

    .profile-user-section {
      flex-direction: row;
      align-items: center;
      gap: 16px;
      text-align: left;
    }

    .profile-user-info {
      align-items: flex-start;
    }

    .profile-avatar {
      margin-top: 0;
    }

    .profile-actions {
      width: auto;
      flex-direction: row;
      margin-top: 0;
    }

    .profile-actions .ant-btn {
      width: auto;
    }

    /* Hide User ID & Phone */
    .profile-meta {
      display: none;
    }
  }

  /* ==========================
     MOBILE (xs)
     ========================== */

  @media (max-width: 575px) {
    .profile-sidebar-content {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
    }

    .profile-user-section {
      width: 100%;
      flex-direction: row;
      align-items: center;
      gap: 16px;
    }

    .profile-user-info {
    align-items: center;
  }

  .profile-actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .profile-actions .ant-btn {
    width: 100%;
  }

  .ant-tabs-nav {
  margin-bottom: 24px !important;
}

.ant-tabs-tab {
  font-weight: 500;
}

.ant-tabs-tab-active {
  font-weight: 600;
}

  
  }
`;