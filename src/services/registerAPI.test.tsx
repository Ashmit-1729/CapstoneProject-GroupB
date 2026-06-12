import { registerAPI } from "./registerAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ SIGN_UP: "/mock-signup-endpoint" }));

describe("registerAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with post and formData then return data", async () => {
        const mockFormData = { name: "Test User", email: "test@example.com" };
        const mockResponse = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockResponse });

        const result = await registerAPI(mockFormData as any);

        expect(result).toEqual(mockResponse);
        expect(apiClient).toHaveBeenCalledWith("post", "/mock-signup-endpoint", mockFormData);
    });

    it("should log error and throw formatted error when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        const error = new Error("Conflict");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        await expect(registerAPI({} as any)).rejects.toThrow("Error fetching summary");
        expect(consoleSpy).toHaveBeenCalledWith(error);
        consoleSpy.mockRestore();
    });
});