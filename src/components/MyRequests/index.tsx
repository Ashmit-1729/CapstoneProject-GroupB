import React, { useEffect, useRef, useState } from "react";
import {
  Typography,
  Tag,
  Button,
  Card,
  Modal,
  Form,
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

import "./MyRequests.css";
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


const statusLabels: Record<string, string> = {
  Pending: "Pending approval",
  Approved: "Approved",
  Delivered: "Delivered",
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
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"All" | "Pending" | "Approved" | "Delivered">("All");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const { userDetails } = useAppContext();


  const addRequestBtnRef = useRef<HTMLButtonElement>(null);
  const viewDetailsBtnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const lastFocusedCardKey = useRef<string | null>(null);

  const liveRegionRef = useRef<HTMLDivElement>(null);

  const announce = (message: string) => {
    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = "";

      setTimeout(() => {
        if (liveRegionRef.current) liveRegionRef.current.textContent = message;
      }, 50);
    }
  };

  useEffect(() => {
    const fetchRequests = async () => {
      const cacheKey = "requests_data";
      const cacheTimeKey = "requests_data_timestamp";
      const CACHE_EXPIRATION_MS = 1000 * 60 * 60;

      const cachedData = sessionStorage.getItem(cacheKey);
      const cachedTime = sessionStorage.getItem(cacheTimeKey);
      const now = Date.now();

      if (cachedData && cachedTime && now - parseInt(cachedTime, 10) < CACHE_EXPIRATION_MS) {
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
          announce("Error: Failed to load requests. Please try again.");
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


  useEffect(() => {
    if (!loading) {
      const count = filteredRequests.length;
      announce(
        `Showing ${count} ${statusFilter === "All" ? "" : statusFilter + " "}request${count !== 1 ? "s" : ""}.`
      );
    }
  }, [statusFilter, loading]);

  const filteredRequests =
    statusFilter === "All"
      ? requests
      : requests.filter((request) => request.status === statusFilter);

  const handleCloseAddModal = () => {
    formik.resetForm();
    setIsModalOpen(false);
  
    setTimeout(() => addRequestBtnRef.current?.focus(), 0);
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
  
    if (lastFocusedCardKey.current) {
      setTimeout(() => {
        viewDetailsBtnRefs.current.get(lastFocusedCardKey.current!)?.focus();
      }, 0);
    }
  };

  const formik = useFormik({
    initialValues: {
      partName: "Compressor",
      quantity: 1,
    },

    onSubmit: (values, { resetForm }) => {
      if (!values.partName.trim()) return;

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
      announce(`Request for ${values.partName} submitted successfully.`);
      resetForm();
      setIsModalOpen(false);
      setTimeout(() => addRequestBtnRef.current?.focus(), 0);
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

  if (loading) {
    return (
      <Flex justify="center" align="center" style={{ minHeight: 200 }}>
        {/* role="status" + aria-label gives screen readers immediate context */}
        <Spin
          size="large"
          aria-label="Loading your requests, please wait"
        />
      </Flex>
    );
  }

  return (
    <>
      {/* Visually hidden live region for dynamic announcements (WCAG 4.1.3) */}
      <div
        ref={liveRegionRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />

      <main className="my-requests-page" aria-labelledby="page-title">
        <div className="page-header">
          {/* id linked to aria-labelledby on <main> */}
          <Title level={4} className="page-title" id="page-title">
            My Requests
          </Title>

          <Button
            type="primary"
            icon={<PlusOutlined aria-hidden="true" />}
            onClick={() => setIsModalOpen(true)}
            ref={addRequestBtnRef}
            aria-haspopup="dialog"
            aria-label="Add new part request"
          >
            Add Request
          </Button>
        </div>

        <div className="filters-container">
          {/* Explicit label association via aria-labelledby (WCAG 1.3.1) */}
          <label id="status-filter-label" className="sr-only">
            Filter requests by status
          </label>
          <Select
            value={statusFilter}
            onChange={(value) =>
              setStatusFilter(value as "All" | "Pending" | "Approved" | "Delivered")
            }
            className="filter-select"
            aria-labelledby="status-filter-label"
            options={[
              { label: `All Requests (${requests.length})`, value: "All" },
              { label: `Pending (${requests.filter((r) => r.status === "Pending").length})`, value: "Pending" },
              { label: `Approved (${requests.filter((r) => r.status === "Approved").length})`, value: "Approved" },
              { label: `Delivered (${requests.filter((r) => r.status === "Delivered").length})`, value: "Delivered" },
            ]}
          />
        </div>

        {/* aria-live region for card list so filter changes are announced */}
        <section aria-labelledby="requests-list-label">
          <h2 id="requests-list-label" className="sr-only">
            {statusFilter === "All" ? "All requests" : `${statusFilter} requests`}
          </h2>

          <Row gutter={[16, 16]}>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((item) => (
                <Col key={item.key} xs={24} sm={24} md={12} lg={8} xl={8}>
                  <Card
                    title={item.partName}
                    className="request-card-styled request-card"
        
                    aria-label={`${item.partName}, status: ${statusLabels[item.status]}`}
                    extra={
                      <Tag
                        color={statusColors[item.status]}
                        icon={
                          item.status === "Delivered"
                            ? <CheckCircleOutlined aria-hidden="true" />
                            : <ClockCircleOutlined aria-hidden="true" />
                        }
         
                        aria-label={`Status: ${statusLabels[item.status]}`}
                      >
                        {item.status}
                      </Tag>
                    }
                  >
                    <div className="request-details">
                      <div>
                        {/* Use <dl> for label/value pairs (WCAG 1.3.1 semantic structure) */}
                        <dl className="request-dl">
                          <div className="request-dl-row">
                            <dt>Quantity</dt>
                            <dd>{item.quantity}</dd>
                          </div>
                          <div className="request-dl-row">
                            <dt>Requested On</dt>
                            <dd>
                              {/* Machine-readable date for assistive tech */}
                              <time dateTime={item.requestedOn}>{item.requestedOn}</time>
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <Button
                        type="link"
                        icon={<FileSearchOutlined aria-hidden="true" />}
                        className="view-details-btn"
                    
                        aria-label={`View details for ${item.partName}`}
                        aria-haspopup="dialog"
                        ref={(el) => {
                          if (el) viewDetailsBtnRefs.current.set(item.key, el as unknown as HTMLButtonElement);
                        }}
                        onClick={() => {
                          lastFocusedCardKey.current = item.key;
                          setSelectedRequest(item);
                          setIsDetailsModalOpen(true);
                        }}
                      >
                        View Details
                      </Button>
                    </div>
                  </Card>
                </Col>
              ))
            ) : (
              <Col span={24}>
                <StyledContentWrapper textAlign="center" customPadding="40px">
                  {/* role="status" so empty-state is announced without being intrusive */}
                  <p role="status">
                    No {statusFilter !== "All" ? statusFilter.toLowerCase() + " " : ""}requests found.
                  </p>
                </StyledContentWrapper>
              </Col>
            )}
          </Row>
        </section>

        {/* ── Add Request Modal ────────────────────────────────────────── */}
        <Modal
          title="Add New Request"
          open={isModalOpen}
          footer={null}
          destroyOnClose
          onCancel={handleCloseAddModal}

          aria-labelledby="add-request-modal-title"
          aria-describedby="add-request-modal-desc"
        >
          <p id="add-request-modal-desc" className="sr-only">
            Use this form to submit a new part request. Select a part name and specify the quantity.
          </p>

          <Form
            layout="vertical"
            onFinish={() => formik.handleSubmit()}
            noValidate
          >
            <Form.Item
              label="Part Name"
              htmlFor="part-name-select"
              required
            >
              <Select
                id="part-name-select"
                value={formik.values.partName}
                placeholder="Select a part"
                onChange={(value) => formik.setFieldValue("partName", value)}
                aria-required="true"
                aria-label="Part name"
                options={Object.keys(partDescriptions).map((part) => ({
                  label: part,
                  value: part,
                }))}
              />
            </Form.Item>

            <Form.Item
              label="Quantity"
              htmlFor="quantity-input"
              required
            >
              <StyledInput.Number
                id="quantity-input"
                min={1}
                value={formik.values.quantity}
                customWidth="100%"
                aria-required="true"
                aria-label="Quantity"
                aria-describedby="quantity-hint"
                onChange={(value) => formik.setFieldValue("quantity", value || 1)}
              />
              <span id="quantity-hint" className="sr-only">
                Minimum quantity is 1.
              </span>
            </Form.Item>

            <Button
              type="primary"
              block
              htmlType="submit"
              aria-label="Submit part request"
            >
              Submit Request
            </Button>
          </Form>
        </Modal>

        {/* ── Request Details Modal ─────────────────────────────────────── */}
        <Modal
          title="Request Details"
          open={isDetailsModalOpen}
          footer={null}
          onCancel={handleCloseDetailsModal}
          aria-labelledby="details-modal-title"
        >
          {selectedRequest && (
            <>
              <Typography.Title level={5} id="details-modal-title">
                {selectedRequest.partName}
              </Typography.Title>

              <section aria-label="Part description">
                <Typography.Text strong>Description</Typography.Text>
                <StyledTypography.Paragraph
                  customWhiteSpace="pre-line"
                  customMargin={8}
                >
                  {partDescriptions[selectedRequest.partName]}
                </StyledTypography.Paragraph>
              </section>

              {/* <dl> for label/value pairs in details modal */}
              <dl className="details-dl">
                <div className="details-dl-row">
                  <dt>Quantity</dt>
                  <dd>{selectedRequest.quantity}</dd>
                </div>
                <div className="details-dl-row">
                  <dt>Order Date</dt>
                  <dd>
                    <time dateTime={selectedRequest.requestedOn}>
                      {selectedRequest.requestedOn}
                    </time>
                  </dd>
                </div>
              </dl>

              {/* aria-label on Steps container describes the progress tracker */}
              <div
                aria-label={`Order progress: currently ${selectedRequest.status}`}
                role="region"
              >
                <Steps
                  current={getCurrentStep(selectedRequest.status)}
                  aria-label="Order status steps"
                  items={[
                    { title: "Pending", description: "Awaiting approval" },
                    { title: "Approved", description: "Request approved" },
                    { title: "Delivered", description: "Part delivered" },
                  ]}
                />
              </div>
            </>
          )}
        </Modal>
      </main>
    </>
  );
};

export default MyRequests;