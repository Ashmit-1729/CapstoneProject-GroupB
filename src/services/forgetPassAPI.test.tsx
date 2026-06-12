import { forgetPassAPI } from "./forgetPassAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ FORGET_PASS: "/mock-forget-endpoint" }));

describe("forgetPassAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with correct endpoint and email then return data", async () => {
        const mockResponse = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockResponse });

        const result = await forgetPassAPI("test@example.com");

        expect(result).toEqual(mockResponse);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-forget-endpoint", "test@example.com");
    });

    it("should log error and throw when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        const error = new Error("Network Error");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        await expect(forgetPassAPI("test@example.com")).rejects.toThrow("Coudln't send a link");
        expect(consoleSpy).toHaveBeenCalledWith("Couldn't send a link", error);
        consoleSpy.mockRestore();
    });
});