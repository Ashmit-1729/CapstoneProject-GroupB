import CryptoJS from "crypto-js";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

type FormFields = {
  user_unique_id?: string;
  user_first_name?: string;
  user_middle_name?: string;
  user_last_name?: string;
  user_email?: string;
  user_password?: string;
  confirm_password?: string;
  prefix?: string;
  user_phone?: string;
  user_dob?: any;
  user_gender?: string;
  user_bio?: string;
  user_img?: string;
  user_address?: string[];
  user_agreement?: boolean;
  user_role?: string;
  user_verified?: string;
  user_active: boolean;
  user_org_limit: number;
};

// type Username = {
//   user_unique_id: string;
// }

const SECRET_KEY = process.env.REACT_APP_PASSWORD_SECRET_KEY;

if (!SECRET_KEY) {
    throw new Error("REACT_APP_PASSWORD_SECRET_KEY is not defined in environment variables");
}
export const registerAPI = async (formData: FormFields) => {
  try {
    const encryptedPassword = CryptoJS.AES.encrypt(
      formData.user_password || "",
      SECRET_KEY
    ).toString();
    formData.user_password = encryptedPassword;
    const response = await apiClient("post", Endpoints.SIGN_UP, formData);

    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error('Error fetching summary');
  }
}
