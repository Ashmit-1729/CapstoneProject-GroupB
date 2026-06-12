import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const getInstructionsAPI = async (item_id: string) => {
  try {
    const response = await apiClient("get", Endpoints.GET_INSTRUCTIONS, item_id);
    return response.data;
  } catch (error) {
    console.error("Error fetching instructions:", error);
    throw error;
  }
};