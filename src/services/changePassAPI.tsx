import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const changePassAPI = async (user_unique_id: string, password: string) => {
    try {
        const response = await apiClient("get", `${Endpoints.CHANGE_PASS}`, {id: user_unique_id, pass: password});
        return response.data;
    } catch (error) {
        console.error("Couldn't change password", error);
        throw new Error("Couldn't change password");
    }
};