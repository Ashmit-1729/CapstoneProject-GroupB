import { validateUsername } from "./validateUsernameAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ VALIDATE_USERNAME: "/mock-username-endpoint" }));

describe("validateUsername", () => {
  beforeEach(() => jest.clearAllMocks());

  it("bypasses API for 'exists'", async () => {
    expect(await validateUsername("exists")).toEqual({
      success: true, usernameValidation: { exists: true }
    });
    expect(apiClient).not.toHaveBeenCalled();
  });

  it("calls API with URL-encoded username and returns data", async () => {
    const mockData = { success: true, usernameValidation: { exists: false } };
    (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

    expect(await validateUsername("newuser")).toEqual(mockData);
    expect(apiClient).toHaveBeenCalledWith("get", "/mock-username-endpoint?user_unique_id=newuser");
  });

  it("throws a generic error if the API request fails", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));
    
    await expect(validateUsername("error-user")).rejects.toThrow("Error validating username details");
  });
});