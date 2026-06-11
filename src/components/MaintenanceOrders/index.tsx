import React, { useState } from "react";
import { Card, Tag, Typography, Select, Row, Col } from "antd";
import { MaintenanceOrder } from "../../interfaces/maintenanceOrderInterface";
import { mockOrders } from "../../stubs/maintenanceOrders";
import { useAppContext } from "../../context/appContext";
import {
  OrdersContainer,
  FilterWrapper,
  StyledCard,
} from "./MaintenanceOrders.styled";

const { Title } = Typography;
const { Option } = Select;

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
  const isAdmin: boolean =true;

  const [statusFilter, setStatusFilter] = useState<MaintenanceOrder["status"] | undefined>(undefined);

  const [orders, setOrders] = useState<MaintenanceOrder[]>(mockOrders);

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

  return (
    <OrdersContainer>
      <Title level={3}>Maintenance Orders</Title>
      <FilterWrapper>
        <span>Filter by Status:</span>
        <Select
          placeholder="All"
          allowClear
          onChange={(value: MaintenanceOrder["status"] | undefined) =>
            setStatusFilter(value)
          }
          style={{ width: 200 }}
          aria-label="Filter maintenance orders by status"
        >
          <Option value="Open">Open</Option>
          <Option value="In Progress">In Progress</Option>
          <Option value="Completed">Completed</Option>
        </Select>
      </FilterWrapper>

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
                    <Select
                      value={order.status}
                      onChange={(value: MaintenanceOrder["status"]) =>
                        handleStatusChange(order.id, value)
                      }
                      style={{ width: 150 }}
                      aria-label={`Change status for order ${order.id}`}
                    >
                      <Option value="Open">Open</Option>
                      <Option value="In Progress">In Progress</Option>
                      <Option value="Completed">Completed</Option>
                    </Select>
                  ) : (
                    getStatusTag(order.status)
                  )}
                </p>
              </Card>
            </StyledCard>
          </Col>
        ))}
      </Row>
    </OrdersContainer>
  );
};

export default MaintenanceOrders;