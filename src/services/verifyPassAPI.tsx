import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const verifyPassAPI = async (user_unique_id: string, password: string) => {
    try {
        const response = await apiClient("get", `${Endpoints.VERIFY_PASS}`, {id: user_unique_id, pass: password});
        return response.data;
    } catch (error) {
        console.error('Couldn\'t verify password', error);
        throw new Error('Couldn\'t verify password');
    }
};