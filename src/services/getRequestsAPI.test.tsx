import { getRequestsAPI } from "./getRequestsAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ GET_REQUESTS: "/mock-requests-endpoint" }));

describe("getRequestsAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with correct endpoint and params then return data", async () => {
        const mockRequests = [{ id: "REQ-001", status: "Pending" }];
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockRequests });

        const result = await getRequestsAPI("user123");

        expect(result).toEqual(mockRequests);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-requests-endpoint", "user123");
    });

    it("should log error and throw when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        const error = new Error("Network Error");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        await expect(getRequestsAPI("user123")).rejects.toThrow("Network Error");
        expect(consoleSpy).toHaveBeenCalledWith("Error fetching requests:", error);
        consoleSpy.mockRestore();
    });
});