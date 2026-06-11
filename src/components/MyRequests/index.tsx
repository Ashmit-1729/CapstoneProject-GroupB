import React, { useContext, useEffect, useState } from "react";
import {
  Typography,
  Tag,
  Button,
  List,
  Modal,
  Form,
  Input,
  InputNumber,
  Segmented,
  Select,
  Steps,
  Col,
  Row,
  Flex,
  Spin,
} from "antd";
import { useFormik } from "formik";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileSearchOutlined,
  PlusOutlined,
} from "@ant-design/icons";

import { StyledMyRequestsPage, StyledRequestCard } from "./myrequests.styled";
import { StyledContentWrapper } from "src/asserts/UI_components/Div/div.styled";
import { StyledInput } from "src/asserts/UI_components/Input/input.styled";
import { StyledTypography } from "src/asserts/UI_components/Title/title.styled";
import { getRequestsAPI } from "src/services/getRequestsAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";
import { useAppContext } from "src/context/appContext";

const { Title } = Typography;

interface RequestItem {
  key: string;
  partName: string;

  quantity: number;
  status: "Pending" | "Approved" | "Delivered";
  requestedOn: string;
}

const statusColors: Record<string, string> = {
  Pending: "orange",
  Approved: "blue",
  Delivered: "green",
};

const getCurrentStep = (status: RequestItem["status"]) => {
  switch (status) {
    case "Pending":
      return 0;
    case "Approved":
      return 1;
    case "Delivered":
      return 2;
    default:
      return 0;
  }
};

const MyRequests: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(
    null,
  );

  const [loading, setLoading] = useState<boolean>(true);

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const [statusFilter, setStatusFilter] = useState<
    "All" | "Pending" | "Approved" | "Delivered"
  >("All");

  const [requests, setRequests] = useState<RequestItem[]>([]);
  const {userDetails} = useAppContext()

  useEffect(() => {
    const fetchRequests = async () => {
      const cacheKey = "requests_data";
      const cacheTimeKey = "requests_data_timestamp";
      const CACHE_EXPIRATION_MS = 1000 * 60 * 60;

      const cachedData = sessionStorage.getItem(cacheKey);
      const cachedTime = sessionStorage.getItem(cacheTimeKey);
      const now = Date.now();

      if (cachedData && cachedTime && (now - parseInt(cachedTime, 10) < CACHE_EXPIRATION_MS)) {
        setRequests(JSON.parse(cachedData));
        setLoading(false);
      } else {
        try {
          const data = await getRequestsAPI(userDetails?.user_unique_id);
          setRequests(data);
          sessionStorage.setItem(cacheKey, JSON.stringify(data));
          sessionStorage.setItem(cacheTimeKey, now.toString());
        } catch (error) {
          ToastMessage.error("Failed to fetch requests");
        } finally {
          setLoading(false);
        }
      }
    };

    fetchRequests();
  }, []);

  useEffect(() => {
    if (requests.length > 0) {
      sessionStorage.setItem("requests_data", JSON.stringify(requests));
      sessionStorage.setItem("requests_data_timestamp", Date.now().toString());
    }
  }, [requests]);

  const filteredRequests =
    statusFilter === "All"
      ? requests
      : requests.filter((request) => request.status === statusFilter);

  const formik = useFormik({
    initialValues: {
      partName: "Compressor",
      quantity: 1,
    },

    onSubmit: (values, { resetForm }) => {
      if (!values.partName.trim()) {
        return;
      }

      const newRequest: RequestItem = {
        key: Date.now().toString(),
        partName: values.partName,
        quantity: values.quantity,
        status: "Pending",
        requestedOn: new Date().toISOString().split("T")[0],
      };

      const updatedRequests = [...requests, newRequest];

      setRequests(updatedRequests);

      sessionStorage.setItem("requests", JSON.stringify(updatedRequests));

      resetForm();
      setIsModalOpen(false);
    },
  });

  const partDescriptions: Record<string, string> = {
    Compressor: `
Power Rating: 18 MW
Material: Titanium Alloy
Weight: 320 kg
Operating Temperature: 450°C
Function: Compresses incoming air before combustion.
`,

    "Fan Blade": `
Material: Carbon Fiber Composite
Length: 1.2 m
Weight: 8 kg
Max RPM: 3,500
Function: Generates primary engine airflow.
`,

    "Exhaust Nozzle": `
Material: Nickel-Based Superalloy
Diameter: 0.9 m
Weight: 95 kg
Temperature Tolerance: 1,200°C
Function: Controls exhaust gas flow and thrust output.
`,

    "Turbine Blade": `
Material: Single-Crystal Superalloy
Weight: 2.5 kg
Temperature Tolerance: 1,500°C
Max Rotational Speed: 12,000 RPM
Function: Extracts energy from high-temperature gases.
`,

    "Combustion Chamber Liner": `
Material: Heat-Resistant Alloy Steel
Thickness: 12 mm
Weight: 75 kg
Temperature Tolerance: 1,300°C
Function: Protects the combustion chamber from thermal stress and erosion.
`,

    "Fuel Injector": `
Material: Stainless Steel
Flow Rate: 250 L/hr
Operating Pressure: 3,500 psi
Weight: 1.2 kg
Function: Delivers fuel into the combustion chamber with precision.
`,
  };

  return (loading ? <Flex justify="center" align="center">
            <Spin size="large" />
          </Flex> : (
    <StyledMyRequestsPage>
      <div className="page-header">
        <Title level={4} className="page-title">
          My Requests
        </Title>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Request
        </Button>
      </div>

      <div className="filters-container">
        <Select
          value={statusFilter}
          onChange={(value) =>
            setStatusFilter(
              value as "All" | "Pending" | "Approved" | "Delivered",
            )
          }
          className="filter-select"
          options={[
            {
              label: `All Requests (${requests.length})`,
              value: "All",
            },
            {
              label: `Pending (${requests.filter((r) => r.status === "Pending").length
                })`,
              value: "Pending",
            },
            {
              label: `Approved (${requests.filter((r) => r.status === "Approved").length
                })`,
              value: "Approved",
            },
            {
              label: `Delivered (${requests.filter((r) => r.status === "Delivered").length
                })`,
              value: "Delivered",
            },
          ]}
        />
      </div>

      <Row gutter={[16, 16]}>
        {filteredRequests.length > 0 ? (
          filteredRequests.map((item) => (
            <Col key={item.key} xs={24} sm={24} md={12} lg={8} xl={8}>
              <StyledRequestCard
                title={item.partName}
                className="request-card"
                extra={
                  <Tag
                    color={statusColors[item.status]}
                    icon={
                      item.status === "Delivered" ? (
                        <CheckCircleOutlined />
                      ) : (
                        <ClockCircleOutlined />
                      )
                    }
                  >
                    {item.status}
                  </Tag>
                }
              >
                <div className="request-details">
                  <div>
                    <strong>Quantity:</strong> {item.quantity}
                  </div>

                  <div>
                    <strong>Requested On:</strong> {item.requestedOn}
                  </div>

                  <Button
                    type="link"
                    icon={<FileSearchOutlined />}
                    className="view-details-btn"
                    onClick={() => {
                      setSelectedRequest(item);
                      setIsDetailsModalOpen(true);
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </StyledRequestCard>
            </Col>
          ))
        ) : (
          <Col span={24}>
            <StyledContentWrapper textAlign="center" customPadding="40px">
              No requests found
            </StyledContentWrapper>
          </Col>
        )}
      </Row>
      <Modal
        title="Add New Request"
        open={isModalOpen}
        footer={null}
        destroyOnClose
        onCancel={() => {
          formik.resetForm();
          setIsModalOpen(false);
        }}
      >
        <Form layout="vertical">
          <Form.Item label="Part Name">
            <Select
              value={formik.values.partName}
              placeholder="Select a part"
              onChange={(value) => formik.setFieldValue("partName", value)}
              options={Object.keys(partDescriptions).map((part) => ({
                label: part,
                value: part,
              }))}
            />
          </Form.Item>

          <Form.Item label="Quantity">
            <StyledInput.Number
              min={1}
              value={formik.values.quantity}
              customWidth="100%"
              onChange={(value) => formik.setFieldValue("quantity", value || 1)}
            />
          </Form.Item>

          <Button type="primary" block onClick={() => formik.handleSubmit()}>
            Submit Request
          </Button>
        </Form>
      </Modal>

      <Modal
        title="Request Details"
        open={isDetailsModalOpen}
        footer={null}
        onCancel={() => setIsDetailsModalOpen(false)}
      >
        {selectedRequest && (
          <>
            <Typography.Title level={5}>
              {selectedRequest.partName}
            </Typography.Title>

            <div>
              <strong>Description:</strong>
              <StyledTypography.Paragraph
                customWhiteSpace="pre-line"
                customMargin={8}
              >
                {partDescriptions[selectedRequest.partName]}
              </StyledTypography.Paragraph>
            </div>

            <Typography.Paragraph>
              <strong>Quantity:</strong> {selectedRequest.quantity}
            </Typography.Paragraph>

            <Typography.Paragraph>
              <strong>Order Date:</strong> {selectedRequest.requestedOn}
            </Typography.Paragraph>

            <Steps
              current={getCurrentStep(selectedRequest.status)}
              items={[
                { title: "Pending" },
                { title: "Approved" },
                { title: "Delivered" },
              ]}
            />
          </>
        )}
      </Modal>
    </StyledMyRequestsPage>
  ));
};

export default MyRequests;
