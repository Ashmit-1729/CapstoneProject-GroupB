import { MaintenanceOrder } from "../interfaces/maintenanceOrderInterface";

export const mockOrders: MaintenanceOrder[] = [
  {
    id: "ORD-001",
    asset: "Engine A",
    part: "Fan Blade",
    issue: "Crack on surface",
    priority: "High",
    status: "Open",
  },
  {
    id: "ORD-002",
    asset: "Pump B",
    part: "Valve",
    issue: "Leakage",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "ORD-003",
    asset: "Motor C",
    part: "Housing Cover",
    issue: "Loose screws",
    priority: "Low",
    status: "Completed",
  },
];