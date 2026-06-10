import { changePassAPI } from "./changePassAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ CHANGE_PASS: "/mock-change-endpoint" }));

describe("changePassAPI", () => {
    beforeEach(() => jest.clearAllMocks());

    it("calls API with user_unique_id and password and returns data", async () => {
        const mockData = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        expect(await changePassAPI({ user_unique_id: "user123", password: "pass123" })).toEqual(mockData);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-change-endpoint", { id: "user123", pass: "pass123" });
    });

    it("calls API with token and password and returns data", async () => {
        const mockData = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        expect(await changePassAPI({ token: "reset-token-123", password: "newPass123!" })).toEqual(mockData);
        expect(apiClient).toHaveBeenCalledWith("get", "/mock-change-endpoint", { token: "reset-token-123", pass: "newPass123!" });
    });

    it("logs error and throws if the API request fails", async () => {
        jest.spyOn(console, "error").mockImplementation(() => { });
        (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));

        await expect(changePassAPI({ user_unique_id: "user123", password: "pass123" })).rejects.toThrow("Couldn't change password");
        expect(console.error).toHaveBeenCalled();
    });
});