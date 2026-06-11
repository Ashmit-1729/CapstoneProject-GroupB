import { changePassAPI } from "./changePassAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ CHANGE_PASS: "/mock-change-endpoint" }));

describe("changePassAPI", () => {
    beforeEach(() => jest.clearAllMocks());

    it("calls API with encrypted password", async () => {
        const mockData = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        const result = await changePassAPI({ user_unique_id: "user123", password: "pass123" });
        
        expect(result).toEqual(mockData);

        const callArgs = (apiClient as jest.Mock).mock.calls[0];
        const params = callArgs[2];

        expect(params.id).toBe("user123");
        
        expect(params.pass).not.toBe("pass123"); 
        expect(typeof params.pass).toBe("string");
    });

    it("calls API with token and encrypted password", async () => {
        const mockData = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

        await changePassAPI({ token: "reset-token-123", password: "newPass123!" });

        const callArgs = (apiClient as jest.Mock).mock.calls[0];
        const params = callArgs[2];

        expect(params.token).toBe("reset-token-123");
        expect(params.pass).not.toBe("newPass123!");
    });
});