import { devEnv } from "src/utils/constants";

// We define the Endpoints interface
export interface IEndpoints {
    VALIDATE_USERNAME: "/validate-username" | "/validateUsername.json";
    VALIDATE_EMAIL: "/validate-email" | "/validateEmail.json";
    VALIDATE_PHONE: "/validate-phone" | "/validatePhoneNumber.json";
    LOGIN: "/login" | "/login.json";
    SIGN_UP: "/register" | "/register.json";
    GET_SUMMARY: "/summary" | "/summary.json";
    GET_DASHBOARD: "/dashboard" | "/dashboard.json";
    UPDATE_PROFILE: "/update-profile" | "/successResult.json";
    UPDATE_PICTURE: "/update-picture" | "/uploadPicture.json";
    DELETE: "/delete" | "/successResult.json";
    VERIFY_PASS: "/verify-pass" | "/successResult.json"
    CHANGE_PASS: "/change-pass" | "/successResult.json"
    GET_INSTRUCTIONS: "/get-instructions" | "/mockInstructions.json"
    GET_REQUESTS: "/get-requests" | "/mockRequests.json"
    GET_ORDERS: "/get-orders" | "/mockOrders.json"
    FORGET_PASS: "/forgetPass" | "/successResult.json"
}

// We declare and initialize the Endpoints object based on the environment
let Endpoints: IEndpoints;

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
        SIGN_UP:'/register.json',
        UPDATE_PROFILE:'/successResult.json',
        UPDATE_PICTURE:'/uploadPicture.json',
        DELETE: "/successResult.json",
        VERIFY_PASS: "/successResult.json",
        CHANGE_PASS: "/successResult.json",
        GET_INSTRUCTIONS: "/mockInstructions.json",
        GET_REQUESTS: '/mockRequests.json',
        GET_ORDERS: '/mockOrders.json',
        FORGET_PASS: '/successResult.json'
    };

} else {

    // Otherwise, use stubs endpoint
    Endpoints = {
        VALIDATE_USERNAME: "/validate-username",
        VALIDATE_EMAIL: "/validate-email",
        VALIDATE_PHONE: "/validate-phone",
        GET_SUMMARY: "/summary",
        GET_DASHBOARD: "/dashboard",
        LOGIN:"/login",
        SIGN_UP:"/register",
        UPDATE_PROFILE:'/update-profile',
        UPDATE_PICTURE:'/update-picture',
        DELETE: '/delete',
        VERIFY_PASS: '/verify-pass',
        CHANGE_PASS: '/change-pass',
        GET_INSTRUCTIONS: '/get-instructions',
        GET_REQUESTS: '/get-requests',
        GET_ORDERS: '/get-orders',
        FORGET_PASS: '/forgetPass'
    };

}

// We export the Endpoints object
export default Endpoints;