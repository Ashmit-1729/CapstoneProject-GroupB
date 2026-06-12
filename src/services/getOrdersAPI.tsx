import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const getOrdersAPI = async () => {
  try {
    const response = await apiClient("get", Endpoints.GET_ORDERS);
    return response.data;
  } catch (error) {
    console.error("Error fetching maintenance orders:", error);
    throw error;
  }
};