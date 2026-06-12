import { getDashboardAPI } from "./dashboardAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ GET_DASHBOARD: "/mock-dashboard-endpoint" }));

describe("getDashboardAPI", () => {
    beforeEach(() => { jest.clearAllMocks(); });

    it("calls API and returns data on success", async () => {
        const mockData = { totalUsers: 10, activeOrders: 5 };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        const result = await getDashboardAPI();

        expect(result).toEqual(mockData);
        expect(apiClient).toHaveBeenCalledWith(
            "get",
            "/mock-dashboard-endpoint",
            {},
            {}
        );
    });

    it("logs error and returns undefined if the API request fails", async () => {
        jest.spyOn(console, "log").mockImplementation(() => { });
        const error = new Error("Network Error");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        const result = await getDashboardAPI();

        expect(console.log).toHaveBeenCalledWith("Error fetching dashboard data", error);
        expect(result).toBeUndefined();
    });
});