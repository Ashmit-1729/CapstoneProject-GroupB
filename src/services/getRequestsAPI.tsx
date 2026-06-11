import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const getRequestsAPI = async (user_unique_id: string) => {
  try {
    const response = await apiClient("get", Endpoints.GET_REQUESTS, user_unique_id);
    return response.data;
  } catch (error) {
    console.error("Error fetching requests:", error);
    throw error;
  }
};