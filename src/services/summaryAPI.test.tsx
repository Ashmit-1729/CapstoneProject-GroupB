import { getSummaryAPI } from "./summaryAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ GET_SUMMARY: "/mock-summary-endpoint" }));

describe("getSummaryAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with correct endpoint and headers then return data", async () => {
        const mockSummary = { id: 1, content: "Summary report" };
        const sessionId = "test-token";
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockSummary });

        const result = await getSummaryAPI(sessionId);

        expect(result).toEqual(mockSummary);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-summary-endpoint", {}, {
            headers: { Authorization: `Bearer ${sessionId}` }
        });
    });

    it("should return undefined when API call fails", async () => {
        jest.spyOn(console, "log").mockImplementation(() => {});
        (apiClient as jest.Mock).mockRejectedValueOnce(new Error("Network Error"));

        const result = await getSummaryAPI("test-token");

        expect(result).toBeUndefined();
    });
});