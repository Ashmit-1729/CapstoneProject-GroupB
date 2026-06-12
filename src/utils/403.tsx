import React from 'react';
import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { AccessDeniedWrapper } from './403.styled';

const NoAccessPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AccessDeniedWrapper>
      <Result
        status="403"
        title="403"
        subTitle="Sorry, you are not authorized to access this page."
        extra={
          <Button
            type="primary"
            onClick={() => navigate('/')}
            aria-label="Go back to home page"
          >
            Back Home
          </Button>
        }
      />
    </AccessDeniedWrapper>
  );
};

export default NoAccessPage;