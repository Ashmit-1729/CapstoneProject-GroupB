import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

interface ChangePassPayload {
    password: string;
    user_unique_id?: string;
    token?: string;
}

export const changePassAPI = async ({ password, user_unique_id, token }: ChangePassPayload) => {
    try {
        const queryParams: Record<string, string> = { pass: password };
        if (user_unique_id) {
            queryParams.id = user_unique_id;
        }
        if (token) {
            queryParams.token = token;
        }

        const response = await apiClient("get", Endpoints.CHANGE_PASS, queryParams);
        return response.data;
    } catch (error) {
        console.error("Couldn't change password", error);
        throw new Error("Couldn't change password");
    }
}