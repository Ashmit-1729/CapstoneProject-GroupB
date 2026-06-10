import { devEnv } from "src/utils/constants";

// We define the Endpoints interface
export interface Endpoints {
    VALIDATE_USERNAME: "/validate-username" | "/validateUsername.json";
    VALIDATE_EMAIL: "/validate-email" | "/validateEmail.json";
    VALIDATE_PHONE: "/validate-phone" | "/validatePhoneNumber.json";
    LOGIN: "/login" | "/login.json";
    SIGN_UP: "/register" | "/register.json";
    GET_SUMMARY: "/summary" | "/summary.json";
    GET_DASHBOARD: "/dashboard" | "/dashboard.json";
    UPDATE_PROFILE: "/update-profile" | "/updateProfile.json";
    UPDATE_PICTURE: "/update-picture" | "/uploadPicture.json";
}

// We declare and initialize the Endpoints object based on the environment
let Endpoints: Endpoints;

const isDevEnv: boolean =
    process.env.REACT_APP_ENVIRONMENT === devEnv.DEV;

if (isDevEnv) {

    // If in development environment, use BE endpoint
    Endpoints = {
        VALIDATE_USERNAME: "/validateUsername.json",
        VALIDATE_EMAIL: "/validateEmail.json",
        VALIDATE_PHONE: "/validatePhoneNumber.json",
        GET_SUMMARY: "/summary.json",
        GET_DASHBOARD: "/dashboard.json",
        LOGIN: "/login.json",
        SIGN_UP: "/register.json",
        UPDATE_PROFILE: "/updateProfile.json",
        UPDATE_PICTURE: "/uploadPicture.json",
    };

} else {

    // Otherwise, use stubs endpoint
    Endpoints = {
        VALIDATE_USERNAME: "/validate-username",
        VALIDATE_EMAIL: "/validate-email",
        VALIDATE_PHONE: "/validate-phone",
        GET_SUMMARY: "/summary",
        GET_DASHBOARD: "/dashboard",
        LOGIN: "/login",
        SIGN_UP: "/register",
        UPDATE_PROFILE: "/update-profile",
        UPDATE_PICTURE: "/update-picture",
    };

}

// We export the Endpoints object
export default Endpoints;