import { devEnv } from "src/utils/constants";

// We define the Endpoints interface
export interface Endpoints {
    VALIDATE_USERNAME: "/validate-username" | "/validateUsername.json";
    VALIDATE_EMAIL: "/validate-email" | "/validateEmail.json";
    VALIDATE_PHONE: "/validate-phone" | "/validatePhoneNumber.json";
    LOGIN:"/login" | "/login.json";
    SIGN_UP:"/register" | '/register.json';
    GET_SUMMARY: "/summary" | "/summary.json";
    UPDATE_PROFILE: "/update-profile" | "/updateProfile.json";
    UPDATE_PICTURE: "/update-picture" | "/uploadPicture.json";
    DELETE: "/delete" | "/delete.json";
    VERIFY_PASS: "/verify-pass" | "/verifyPass.json"
    CHANGE_PASS: "/change-pass" | "/changePass.json"
}

// We declare and initialize the Endpoints object based on the environment
let Endpoints: Endpoints;
const isDevEnv: boolean = process.env.REACT_APP_ENVIRONMENT === devEnv.DEV;

if (isDevEnv) {
    // If in development environment, use BE endpoint
    Endpoints = {
        VALIDATE_USERNAME: "/validateUsername.json",
        VALIDATE_EMAIL: "/validateEmail.json",
        VALIDATE_PHONE: "/validatePhoneNumber.json",
        GET_SUMMARY: "/summary.json",
        LOGIN: "/login.json",
        SIGN_UP:'/register.json',
        UPDATE_PROFILE:'/updateProfile.json',
        UPDATE_PICTURE:'/uploadPicture.json',
        DELETE: "/delete.json",
        VERIFY_PASS: "/verifyPass.json",
        CHANGE_PASS: "/changePass.json"
    };
} else {
    // Otherwise, use stubs endpoint
    Endpoints = {
        VALIDATE_USERNAME: "/validate-username",
        VALIDATE_EMAIL: "/validate-email",
        VALIDATE_PHONE: "/validate-phone",
        GET_SUMMARY: "/summary",
        LOGIN:"/login",
        SIGN_UP:"/register",
        UPDATE_PROFILE:'/update-profile',
        UPDATE_PICTURE:'/update-picture',
        DELETE: '/delete.json',
        VERIFY_PASS: '/verify-pass',
        CHANGE_PASS: '/change-pass'
    };
}

// We export the Endpoints object
export default Endpoints;
