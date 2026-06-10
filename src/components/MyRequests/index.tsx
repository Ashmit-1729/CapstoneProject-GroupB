import React, { useState } from "react";
import {
  Card,
  Typography,
  Tag,
  Space,
  Button,
  List,
  Modal,
  Form,
  Input,
  InputNumber,
} from "antd";
import { useFormik } from "formik";
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileSearchOutlined,
  PlusOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

interface RequestItem {
  key: string;
  partName: string;
  quantity: number;
  status: "Pending" | "Approved" | "Delivered";
  requestedOn: string;
}

const defaultRequests: RequestItem[] = [
  {
    key: "1",
    partName: "Compressor",
    quantity: 2,
    status: "Pending",
    requestedOn: "2025-04-28",
  },
  {
    key: "2",
    partName: "Fan Blade",
    quantity: 1,
    status: "Approved",
    requestedOn: "2025-04-25",
  },
  {
    key: "3",
    partName: "Exhaust Nozzle",
    quantity: 3,
    status: "Delivered",
    requestedOn: "2025-04-20",
  },
];

const statusColors: Record<string, string> = {
  Pending: "orange",
  Approved: "blue",
  Delivered: "green",
};

const MyRequests: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [requests, setRequests] = useState<RequestItem[]>(() => {
    const storedRequests = sessionStorage.getItem("requests");

    if (storedRequests) {
      return JSON.parse(storedRequests);
    }

    sessionStorage.setItem(
      "requests",
      JSON.stringify(defaultRequests)
    );

    return defaultRequests;
  });

  const formik = useFormik({
    initialValues: {
      partName: "",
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

      sessionStorage.setItem(
        "requests",
        JSON.stringify(updatedRequests)
      );

      resetForm();
      setIsModalOpen(false);
    },
  });

  return (
    <div style={{ padding: 16 }}>
      <Space
        style={{
          width: "100%",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          My Requests
        </Title>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Request
        </Button>
      </Space>

      <List
        dataSource={requests}
        renderItem={(item) => (
          <Card
            key={item.key}
            title={item.partName}
            style={{
              marginBottom: 16,
              borderRadius: 8,
            }}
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
            <Space direction="vertical">
              <div>
                <strong>Quantity:</strong> {item.quantity}
              </div>

              <div>
                <strong>Requested On:</strong>{" "}
                {item.requestedOn}
              </div>

              <Button
                type="link"
                icon={<FileSearchOutlined />}
                style={{ padding: 0 }}
              >
                View Details
              </Button>
            </Space>
          </Card>
        )}
      />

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
            <Input
              name="partName"
              placeholder="Enter part name"
              value={formik.values.partName}
              onChange={formik.handleChange}
            />
          </Form.Item>

          <Form.Item label="Quantity">
            <InputNumber
              min={1}
              style={{ width: "100%" }}
              value={formik.values.quantity}
              onChange={(value) =>
                formik.setFieldValue("quantity", value || 1)
              }
            />
          </Form.Item>

          <Button
            type="primary"
            block
            onClick={() => formik.handleSubmit()}
          >
            Submit Request
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default MyRequests;