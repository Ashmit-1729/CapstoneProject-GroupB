import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";
import CryptoJS from "crypto-js";


const SECRET_KEY = process.env.REACT_APP_PASSWORD_SECRET_KEY;
if (!SECRET_KEY) {
    throw new Error("REACT_APP_PASSWORD_SECRET_KEY is not defined in environment variables");
}

export const loginAPI = async (formData: {
  user_unique_id: string;
  user_password: string;
}) => {
  try {
    const encryptedPassword = CryptoJS.AES.encrypt(
      formData.user_password,
      SECRET_KEY
    ).toString();
    formData.user_password = encryptedPassword
    const response = await apiClient("post", Endpoints.LOGIN, formData);
    // const response = await axios.get("http://localhost:3000/stubs/login.json");
    return response;
  } catch (error) {
    //Need to add global notification for errors.  TODO
    console.log("----", error);
  }
};
