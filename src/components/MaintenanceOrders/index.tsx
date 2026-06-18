import React, { useEffect, useState } from "react";
import { Card, Tag, Typography, Select, Row, Col, Flex, Spin } from "antd";
import "./MaintenanceOrders.css";
import { MaintenanceOrder } from "../../interfaces/maintenanceOrderInterface";
import { mockOrders } from "../../stubs/maintenanceOrders";

const { Title } = Typography;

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

const statusOptions = [
  { value: "Open", label: "Open" },
  { value: "In Progress", label: "In Progress" },
  { value: "Completed", label: "Completed" },
];

const MaintenanceOrders: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<
    MaintenanceOrder["status"] | undefined
  >(undefined);

  const [loading, setLoading] = useState<boolean>(true);

  const [orders, setOrders] = useState<MaintenanceOrder[]>([]);

  const isAdmin = true;

  const filteredOrders: MaintenanceOrder[] = statusFilter
    ? orders.filter((order) => order.status === statusFilter)
    : orders;

  const handleStatusChange = (
    orderId: string,
    newStatus: MaintenanceOrder["status"]
  ): void => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            status: newStatus,
          }
        : order
    );

    setOrders(updatedOrders);

    sessionStorage.setItem(
      "maintenance_orders",
      JSON.stringify(updatedOrders)
    );
  };

  useEffect(() => {
    const loadOrders = (): void => {
      const cacheKey = "maintenance_orders";
      const cacheTimeKey = "maintenance_orders_timestamp";
      const cacheExpirationMs = 1000 * 60 * 60;

      try {
        const cachedData = sessionStorage.getItem(cacheKey);
        const cachedTime = sessionStorage.getItem(cacheTimeKey);

        const now = Date.now();

        if (
          cachedData &&
          cachedTime &&
          now - Number(cachedTime) < cacheExpirationMs
        ) {
          const parsedOrders: MaintenanceOrder[] =
            JSON.parse(cachedData);

          setOrders(parsedOrders);
        } else {
          setOrders(mockOrders);

          sessionStorage.setItem(
            cacheKey,
            JSON.stringify(mockOrders)
          );

          sessionStorage.setItem(
            cacheTimeKey,
            now.toString()
          );
        }
      } catch (error) {
        console.error("Failed to load orders", error);
        setOrders(mockOrders);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) {
    return (
      <Flex justify="center" align="center">
        <Spin size="large" />
      </Flex>
    );
  }

  return (
    <div className="orders-container">
      <Title level={3}>Maintenance Orders</Title>

      <div className="filter-wrapper">
        <label htmlFor="status-filter">
          Filter by Status:
        </label>

        <Select
          id="status-filter"
          className="filter-select"
          placeholder="All"
          allowClear
          value={statusFilter}
          options={statusOptions}
          onChange={(
            value: MaintenanceOrder["status"] | undefined
          ) => setStatusFilter(value)}
          aria-label="Filter maintenance orders by status"
        />
      </div>

      {filteredOrders.length > 0 ? (
        <Row gutter={[24, 24]}>
          {filteredOrders.map((order) => (
            <Col
              xs={24}
              sm={12}
              md={8}
              lg={6}
              key={order.id}
            >
              <div className="order-card-wrapper">
                <Card
                  title={order.asset}
                  bordered={false}
                  hoverable
                  aria-label={`Maintenance order ${order.id}`}
                >
                  <p>
                    <strong>Order ID:</strong> {order.id}
                  </p>

                  <p>
                    <strong>Part:</strong> {order.part}
                  </p>

                  <p>
                    <strong>Issue:</strong> {order.issue}
                  </p>

                  <p>
                    <strong>Priority:</strong>{" "}
                    {getPriorityTag(order.priority)}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {isAdmin ? (
                      <Select
                        className="status-select"
                        value={order.status}
                        options={statusOptions}
                        onChange={(
                          value: MaintenanceOrder["status"]
                        ) =>
                          handleStatusChange(
                            order.id,
                            value
                          )
                        }
                        aria-label={`Change status for order ${order.id}`}
                      />
                    ) : (
                      getStatusTag(order.status)
                    )}
                  </p>
                </Card>
              </div>
            </Col>
          ))}
        </Row>
      ) : (
        <Title level={5}>No Content Found</Title>
      )}
    </div>
  );
};

export default MaintenanceOrders;