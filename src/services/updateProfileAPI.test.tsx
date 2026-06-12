import { updateProfileAPI } from "./updateProfileAPI";
import { apiClient } from "src/api/apiClient";
import Endpoints from "src/api/endpoints";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ UPDATE_PROFILE: "/mock-update-endpoint" }));

describe("updateProfileAPI", () => {beforeEach(() => {jest.clearAllMocks();});

    it("should call apiClient with put and return data", async () => {
        const mockData = { name: "New Name" };
        const mockResponse = { success: true };
        (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockResponse });

        const result = await updateProfileAPI(mockData);

        expect(result).toEqual(mockResponse);
        expect(apiClient).toHaveBeenCalledWith("put", "/mock-update-endpoint", mockData, {
            headers: { Authorization: expect.stringContaining("Bearer") }
        });
    });

    it("should return undefined when API call fails", async () => {
        (apiClient as jest.Mock).mockRejectedValueOnce(new Error("Update Failed"));

        const result = await updateProfileAPI({});

        expect(result).toBeUndefined();
    });
});