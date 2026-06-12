import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";
import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.REACT_APP_PASSWORD_SECRET_KEY;

if (!SECRET_KEY) {
    throw new Error("REACT_APP_PASSWORD_SECRET_KEY is not defined in environment variables");
}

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