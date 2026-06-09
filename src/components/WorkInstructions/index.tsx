import React, { useState } from "react";
import { Card, Steps, Typography, Image, Button, Flex, Modal } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

type InstructionStep = {
  step: number;
  title: string;
  instruction: string;
  image?: string;
};

const demoInstructions: InstructionStep[] = [
  {
    step: 1,
    title: "Turn Off Power",
    instruction:
      "Ensure the motor is disconnected from all power sources before proceeding.",
    image: "/images/step1.png",
  },
  {
    step: 2,
    title: "Remove Motor Cover",
    instruction:
      "Use a screwdriver to remove the four screws on the top of the motor casing.",
    image: "/images/step2.png",
  },
  {
    step: 3,
    title: "Inspect Internal Components",
    instruction:
      "Check for signs of wear, corrosion, or damage inside the housing.",
    image: "/images/step3.png",
  },
  {
    step: 4,
    title: "Replace Fan Blade",
    instruction:
      "Detach the old fan blade and install the replacement. Ensure it’s secure.",
    image: "/images/step4.png",
  },
  {
    step: 5,
    title: "Reassemble and Test",
    instruction: "Reattach the motor cover and test for proper operation.",
  },
];

const WorkInstructionsDemo: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const numSteps = demoInstructions.length;
  const clickHandlerIncrease = () => {
    if (currentStep === numSteps) {
      setModalOpen(true)
      return;
    }
    else {
      setCurrentStep(val => val + 1)
      if (currentStep === numSteps - 1) setModalOpen(true)
    };
  }
  const clickHandlerDecrease = () => {
    if (currentStep === 0) return;
    setCurrentStep(val => val - 1);
  }
  return (
    <div style={{ padding: "24px", maxWidth: 800, margin: "0 auto" }}>
      <Card
        title="Work Instructions - Engine A"
        style={{
          borderRadius: 10,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Paragraph type="secondary">
          Follow these steps to repair the selected motor.
        </Paragraph>

        <Steps
          orientation="vertical"
          current={currentStep}
          items={demoInstructions.map((step, index) => ({
            title: `Step ${step.step}: ${step.title}`,
            status: index === currentStep ? "process" : index < currentStep ? "finish" : "wait",
            description: (
              <div style={{ fontWeight: index === currentStep ? 500 : 400 }}>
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
              </div>
            ),
          }))}
        />

        <div style={{ textAlign: "right", marginTop: 24 }}>
          <Flex gap="small" justify="flex-end" wrap="wrap">
            <Button danger onClick={clickHandlerDecrease} type="primary">Go Back to Previous Step</Button>
            <Button onClick={clickHandlerIncrease} type="primary">Mark as Completed</Button>
          </Flex>
        </div>
      </Card>
      <Modal
        centered
        closable={false}
        footer={null}
        open={modalOpen}
        onOk={() => setModalOpen(false)}
        onCancel={() => setModalOpen(false)}
        width={{
          xs: '90%',
          sm: '80%',
          md: '70%',
          lg: '60%',
          xl: '50%',
          xxl: '40%',
        }}
      >
        <div style={{ textAlign: "center", padding: "24px" }}>
          <CheckCircleOutlined
            style={{
              fontSize: "56px",
              color: "#52c41a",
              marginBottom: "16px"
            }}
          />

          <Title level={3}>
            Congratulations!
          </Title>

          <Text type="secondary">
            You have successfully completed the task.
          </Text>
        </div>
      </Modal>
    </div>
  );
};

export default WorkInstructionsDemo;
