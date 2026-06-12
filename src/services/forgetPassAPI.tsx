import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

// TODO: Add more descriptive errors like: "User Email not found"
export const forgetPassAPI = async (email: string) => {
    try {
        const response = await apiClient("get", Endpoints.FORGET_PASS, email);
        return response.data;
    } catch (error) {
        console.error("Couldn't send a link", error);
        throw new Error("Coudln't send a link");
    }
}