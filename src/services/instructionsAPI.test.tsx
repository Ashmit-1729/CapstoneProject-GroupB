import { getInstructionsAPI } from "./instructionsAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ GET_INSTRUCTIONS: "/mock-instructions-endpoint" }));

describe("getInstructionsAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with correct endpoint and item_id then return data", async () => {
        const mockInstructions = [{ step: 1, text: "Follow procedure" }];
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockInstructions });

        const result = await getInstructionsAPI("item-123");

        expect(result).toEqual(mockInstructions);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-instructions-endpoint", "item-123");
    });

    it("should log error and throw when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        const error = new Error("Network Error");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        await expect(getInstructionsAPI("item-123")).rejects.toThrow("Network Error");
        expect(consoleSpy).toHaveBeenCalledWith("Error fetching instructions:", error);
        consoleSpy.mockRestore();
    });
});