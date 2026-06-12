import React, { useEffect, useState } from "react";
import { Card, Tag, Typography, Select, Row, Col, Flex, Spin } from "antd";
import { useAppContext } from "../../context/appContext";
import {
  OrdersContainer,
  FilterWrapper,
  StyledCard,
} from "./MaintenanceOrders.styled";
import { StyledSelect } from "src/asserts/UI_components/Select/select.styled";
import { getOrdersAPI } from "src/services/getOrdersAPI";
import { ToastMessage } from "src/asserts/UI_components/ToastMessage.tsx/toastMessage.styled";

const { Title } = Typography;
const { Option } = Select;

export interface MaintenanceOrder {
  id: string;
  asset: string;
  part: string;
  issue: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Completed";
}

const getPriorityTag = (
  priority: MaintenanceOrder["priority"]
): React.ReactNode => {
  const colorMap: Record<MaintenanceOrder["priority"], string> = {
    High: "red",
    Medium: "orange",
    Low: "green",
  };
  return <Tag color={colorMap[priority]}>{priority}</Tag>;
};

const getStatusTag = (
  status: MaintenanceOrder["status"]
): React.ReactNode => {
  const colorMap: Record<MaintenanceOrder["status"], string> = {
    Open: "volcano",
    "In Progress": "blue",
    Completed: "green",
  };
  return <Tag color={colorMap[status]}>{status}</Tag>;
};

const MaintenanceOrders: React.FC = () => {
  const { userDetails } = useAppContext();
  const isAdmin: boolean = true;

  const [statusFilter, setStatusFilter] = useState<MaintenanceOrder["status"] | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);
  const [orders, setOrders] = useState<MaintenanceOrder[]>([]);
  const filteredOrders: MaintenanceOrder[] = statusFilter
    ? orders.filter((order) => order.status === statusFilter)
    : orders;

  const handleStatusChange = (
    orderId: string,
    newStatus: MaintenanceOrder["status"]
  ): void => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  useEffect(() => {
    const loadOrders = async () => {
      const cacheKey = "maintenance_orders";
      const cacheTimeKey = "maintenance_orders_timestamp";
      const CACHE_EXPIRATION_MS = 1000 * 60 * 60;

      const cachedData = sessionStorage.getItem(cacheKey);
      const cachedTime = sessionStorage.getItem(cacheTimeKey);
      const now = Date.now();

      if (cachedData && cachedTime && (now - parseInt(cachedTime, 10) < CACHE_EXPIRATION_MS)) {
        setOrders(JSON.parse(cachedData));
        setLoading(false);
      } else {
        try {
          const data = await getOrdersAPI();
          setOrders(data);
          sessionStorage.setItem(cacheKey, JSON.stringify(data));
          sessionStorage.setItem(cacheTimeKey, now.toString());
        } catch (error) {
          ToastMessage.error("Failed to fetch orders");
        } finally {
          setLoading(false);
        }
      }
    };

    loadOrders();
  }, []);

  return loading ? <Flex justify="center" align="center">
            <Spin size="large" />
          </Flex>: (
    <OrdersContainer>
      <Title level={3}>Maintenance Orders</Title>
      <FilterWrapper>
        <span>Filter by Status:</span>
        <StyledSelect
          placeholder="All"
          allowClear
          customWidth={200}
          onChange={(value: MaintenanceOrder["status"] | undefined) =>
            setStatusFilter(value)
          }
          aria-label="Filter maintenance orders by status"
        >
          <Option value="Open">Open</Option>
          <Option value="In Progress">In Progress</Option>
          <Option value="Completed">Completed</Option>
        </StyledSelect>
      </FilterWrapper>
      {orders && orders.length > 0 ?
      <Row gutter={[24, 24]}>
        {filteredOrders.map((order) => (
          <Col xs={24} sm={12} md={8} lg={6} key={order.id}>
            <StyledCard>
              <Card
                title={order.asset}
                bordered={false}
                hoverable
                aria-label={`Maintenance order ${order.id} for ${order.asset}`}
              >
                <p><strong>Order ID:</strong> {order.id}</p>
                <p><strong>Part:</strong> {order.part}</p>
                <p><strong>Issue:</strong> {order.issue}</p>
                <p><strong>Priority:</strong> {getPriorityTag(order.priority)}</p>
                <p>
                  <strong>Status: </strong>
                  {isAdmin ? (
                    <StyledSelect
                      value={order.status}
                      customMaxWidth={150}
                      onChange={(value: MaintenanceOrder["status"]) =>
                        handleStatusChange(order.id, value)
                      }
                      aria-label={`Change status for order ${order.id}`}
                    >
                      <Option value="Open">Open</Option>
                      <Option value="In Progress">In Progress</Option>
                      <Option value="Completed">Completed</Option>
                    </StyledSelect>
                  ) : (
                    getStatusTag(order.status)
                  )}
                </p>
              </Card>
            </StyledCard>
          </Col>
        ))}
      </Row> : <>No Content Found</>}
    </OrdersContainer>
  );
};

export default MaintenanceOrders;