export interface MaintenanceOrder {
  id: string;
  asset: string;
  part: string;
  issue: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Completed";
}