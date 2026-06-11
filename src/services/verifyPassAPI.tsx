import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";
import CryptoJS from "crypto-js";

const SECRET_KEY = "CagHKozTTJqLffF8KJChNp4926AQ8pRe";

export const verifyPassAPI = async (user_unique_id: string, password: string) => {
    try {
        const encryptedPasswordCurr = CryptoJS.AES.encrypt(
            password,
            SECRET_KEY
        ).toString();
        const response = await apiClient("get", `${Endpoints.VERIFY_PASS}`, { id: user_unique_id, pass: encryptedPasswordCurr });
        return response.data;
    } catch (error) {
        console.error('Couldn\'t verify password', error);
        throw new Error('Couldn\'t verify password');
    }
};