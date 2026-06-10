import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const uploadPictureAPI = async (imageLink: string | undefined | null) => {
    try {
        const response = await apiClient("get", `${Endpoints.UPDATE_PICTURE}`);
        return response.data;
    } catch (error) {
        console.error('Error updating profile picture:', error);
        throw new Error('Error updating profile picture');
    }
};