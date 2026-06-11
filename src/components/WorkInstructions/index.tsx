import React, { useEffect, useState } from "react";
import { Card, Steps, Typography, Image, Button, Flex, Modal, Spin } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import { StyledContentWrapper } from "src/asserts/UI_components/Div/div.styled";
import { StyledCard } from "src/asserts/UI_components/Card/logincard.styled";
import { StyledIconWrapper } from "src/asserts/UI_components/Icon/icon.styled";
import { getInstructionsAPI } from "src/services/instructionsAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";

const { Title, Paragraph, Text } = Typography;

type InstructionStep = {
  step: number;
  title: string;
  instruction: string;
  image?: string;
};

const WorkInstructionsDemo: React.FC = () => {
  const [instructions, setInstructions] = useState<InstructionStep[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const numSteps = instructions.length;
  const clickHandlerIncrease = () => {
    if (currentStep === numSteps) {
      setModalOpen(true)
      return;
    }
    else {
      setCurrentStep(val => val + 1)
      if (instructions?.length > 1 && currentStep === numSteps - 1) setModalOpen(true)
    };
  }
  const clickHandlerDecrease = () => {
    if (currentStep === 0) return;
    setCurrentStep(val => val - 1);
  }

  useEffect(() => {
    const fetchInstructions = async () => {
      setLoading(true);
      try {
        const cacheKey = "workInstructions_engineA";
        const cacheTimeKey = "workInstructions_engineA_timestamp";
        const CACHE_EXPIRATION_MS = 1000 * 60 * 60;

        const cachedData = localStorage.getItem(cacheKey);
        const cachedTime = localStorage.getItem(cacheTimeKey);
        const now = Date.now();

        if (cachedData && cachedTime && (now - parseInt(cachedTime, 10) < CACHE_EXPIRATION_MS)) {
          setInstructions(JSON.parse(cachedData));
        } else {
          const data = await getInstructionsAPI("random_id");
          setInstructions(data);
          localStorage.setItem(cacheKey, JSON.stringify(data));
          localStorage.setItem(cacheTimeKey, now.toString());
        }
      } catch (error) {
        ToastMessage.error("Failed to load instructions");
      } finally {
        setLoading(false);
      }
    };

    fetchInstructions();
  }, []);

  return (
    <StyledContentWrapper
      customPadding="24px"
      customMaxWidth={800}
      customMargin="0 auto"
    >{loading ? (
      <Flex justify="center" align="center">
        <Spin size="large" />
      </Flex>
    ) : (
      <StyledCard
        title="Work Instructions - Engine A"
        customBorderRadius={10}
        customBoxShadow="0 4px 12px rgba(0, 0, 0, 0.1)"
      >

        {!instructions ? <Paragraph type="secondary">
          No content found
        </Paragraph> :
          <>
            <Paragraph type="secondary">
              Follow these steps to repair the selected motor.
            </Paragraph>

            <Steps
              direction="vertical"
              current={currentStep}
              items={instructions.map((step, index) => ({
                title: `Step ${step.step}: ${step.title}`,
                status: index === currentStep ? "process" : index < currentStep ? "finish" : "wait",
                description: (
                  <StyledContentWrapper customFontWeight={index === currentStep ? 500 : 400}>
                    <p>{step.instruction}</p>

                    {/* {step.image && (
          <Image
            src={step.image}
            alt={step.title}
            style={{
              maxWidth: 300,
              borderRadius: 6,
              marginTop: 8,
              boxShadow:
                index === 0
                  ? "0 0 8px rgba(24, 144, 255, 0.4)"
                  : undefined,
            }}
          />
        )} */}
                  </StyledContentWrapper>
                ),
              }))}
            />
            <StyledContentWrapper textAlign="right" customMarginTop={24}>
              <Flex gap="small" justify="flex-end" wrap="wrap">
                <Button danger onClick={clickHandlerDecrease} type="primary">Go Back to Previous Step</Button>
                <Button onClick={clickHandlerIncrease} type="primary">Mark as Completed</Button>
              </Flex>
            </StyledContentWrapper></>}
      </StyledCard>)}
      <Modal
        centered
        closable={false}
        footer={null}
        open={modalOpen}
        onOk={() => setModalOpen(false)}
        onCancel={() => setModalOpen(false)}
        styles={{
          content: {
            maxWidth: "800px",
            margin: "0 auto",
          },
        }}

      >
        <StyledContentWrapper textAlign="center" customPadding="24px">
          <StyledIconWrapper
            fontsize="56px"
            color="#52c41a"
            marginbottom={16}
          >
            <CheckCircleOutlined />
          </StyledIconWrapper>

          <Title level={3}>
            Congratulations!
          </Title>

          <Text type="secondary">
            You have successfully completed the task.
          </Text>
        </StyledContentWrapper>
      </Modal>
    </StyledContentWrapper>
  );
};

export default WorkInstructionsDemo;
