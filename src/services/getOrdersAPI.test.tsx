import { getOrdersAPI } from "./getOrdersAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ GET_ORDERS: "/mock-orders-endpoint" }));

describe("getOrdersAPI", () => {beforeEach(() => {jest.clearAllMocks();});

    it("should call apiClient with correct endpoint and return data", async () => {
        const mockOrders = [
            { id: "ORD-001", asset: "Engine A" },
            { id: "ORD-002", asset: "Motor B" }
        ];

        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockOrders });

        const result = await getOrdersAPI();

        expect(result).toEqual(mockOrders);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-orders-endpoint");
    });

    it("should log error and throw when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => { });
        const error = new Error("Network Error");

        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        await expect(getOrdersAPI()).rejects.toThrow("Network Error");

        expect(consoleSpy).toHaveBeenCalledWith("Error fetching maintenance orders:", error);

        consoleSpy.mockRestore();
    });
});