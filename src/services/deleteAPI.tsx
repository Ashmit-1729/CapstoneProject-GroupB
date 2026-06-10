import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const deleteAPI = async (user_unique_id: string) => {
  try {
    const response = await apiClient("post", Endpoints.DELETE, user_unique_id);
    return response;
  } catch (error) {
        throw new Error('Error deleting account');
  }
};
