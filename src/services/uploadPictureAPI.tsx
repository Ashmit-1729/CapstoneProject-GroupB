import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const uploadPictureAPI = async (imageLink: string) => {
    try {
        const queryParams = new URLSearchParams({ image_link: imageLink }).toString();

        const response = await apiClient("get", `${Endpoints.UPDATE_PICTURE}?${queryParams}`);
        return response.data;
    } catch (error) {
        console.error('Error updating profile picture:', error);
        throw new Error('Error updating profile picture');
    }
};