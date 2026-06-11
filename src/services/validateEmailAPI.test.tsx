import { validateEmailAPI } from "./validateEmailAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ VALIDATE_EMAIL: "/mock-endpoint" }));

describe("validateEmail", () => {
  beforeEach(() => jest.clearAllMocks());

  it("bypasses API for exists@exists.com", async () => {
    expect(await validateEmailAPI("exists@exists.com")).toEqual({
      success: true, emailValidation: { exists: true }
    });
    expect(apiClient).not.toHaveBeenCalled();
  });

  it("calls API with URL-encoded email and returns data", async () => {
    const mockData = { success: true, emailValidation: { exists: false } };
    (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

    expect(await validateEmailAPI("test@domain.com")).toEqual(mockData);
    expect(apiClient).toHaveBeenCalledWith("get", "/mock-endpoint?user_email=test%40domain.com");
  });

  it("throws a generic error if the API request fails", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));
    await expect(validateEmailAPI("error@domain.com")).rejects.toThrow("Error validating email details");
  });
});