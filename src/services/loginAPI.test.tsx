import { loginAPI } from "./loginAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ LOGIN: "/mock-login-endpoint" }));

describe("loginAPI", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should call apiClient with post and formData then return response", async () => {
        const mockFormData = { user_unique_id: "user123", user_password: "password123" };
        const mockResponse = { data: { success: true } };
        (apiClient as jest.Mock).mockResolvedValueOnce(mockResponse);

        const result = await loginAPI(mockFormData);

        expect(result).toEqual(mockResponse);
        expect(apiClient).toHaveBeenCalledWith("post", "/mock-login-endpoint", mockFormData);
    });

    it("should log error and return undefined when API call fails", async () => {
        const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
        const error = new Error("Auth Failed");
        (apiClient as jest.Mock).mockRejectedValueOnce(error);

        const result = await loginAPI({ user_unique_id: "user123", user_password: "password123" });

        expect(result).toBeUndefined();
        expect(consoleSpy).toHaveBeenCalledWith("----", error);
        consoleSpy.mockRestore();
    });
});