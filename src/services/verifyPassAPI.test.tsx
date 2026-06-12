import { verifyPassAPI } from "./verifyPassAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ VERIFY_PASS: "/mock-endpoint" }));

describe("verifyPassAPI", () => {
    beforeEach(() => jest.clearAllMocks());

    it("calls API with encrypted params and returns data", async () => {
    const mockData = { success: true };
    (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

    const result = await verifyPassAPI("user123", "pass123");
    
    expect(result).toEqual(mockData);
    
    expect(apiClient).toHaveBeenCalled();
    
    const callArgs = (apiClient as jest.Mock).mock.calls[0];
    const params = callArgs[2];
    
    expect(params.id).toBe("user123");
    expect(params.pass).not.toBe("pass123");
    expect(typeof params.pass).toBe("string");
});

    it("logs error and throws if the API request fails", async () => {
        jest.spyOn(console, "error").mockImplementation(() => { });
        (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));

        await expect(verifyPassAPI("user123", "pass123")).rejects.toThrow("Couldn't verify password");
        expect(console.error).toHaveBeenCalled();
    });
});