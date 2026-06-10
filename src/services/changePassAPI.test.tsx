import { changePassAPI } from "./changePassAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ CHANGE_PASS: "/mock-endpoint" }));

describe("changePassAPI", () => {
    beforeEach(() => jest.clearAllMocks());

    it("calls API with params and returns data", async () => {
        const mockData = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        expect(await changePassAPI("user123", "pass123")).toEqual(mockData);
        expect(apiClient as jest.Mock).toHaveBeenCalledWith("get", "/mock-endpoint", { id: "user123", pass: "pass123" });
    });

    it("logs error and throws if the API request fails", async () => {
        jest.spyOn(console, "error").mockImplementation(() => { });
        (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));

        await expect(changePassAPI("user123", "pass123")).rejects.toThrow("Couldn't change password");
        expect(console.error).toHaveBeenCalled();
    });
});