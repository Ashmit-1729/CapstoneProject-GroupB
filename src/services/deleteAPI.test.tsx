import { deleteAPI } from "./deleteAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ DELETE: "/mock-delete-endpoint" } ));

describe("deleteAPI", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls the API with correct params and returns the response", async () => {
    const mockResponse = { data: { success: true } };
    (apiClient as jest.Mock).mockResolvedValueOnce(mockResponse);
    const result = await deleteAPI("user123");
    expect(result).toEqual(mockResponse);
    expect(apiClient).toHaveBeenCalledWith("post", "/mock-delete-endpoint", "user123");
  });

  it("throws a specific error if the API request fails", async () => {
    (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));
    await expect(deleteAPI("user123")).rejects.toThrow("Error deleting account");
  });
});