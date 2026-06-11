import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

export const getDashboardAPI = async () => {

    try {

        const response = await apiClient(
            "get",
            Endpoints.GET_DASHBOARD,
            {},
            {}
        );

        return response.data;

    } catch (error) {

        console.log("Error fetching dashboard data", error);

    }

};