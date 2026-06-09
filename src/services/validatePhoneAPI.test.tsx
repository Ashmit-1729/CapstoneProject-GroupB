import { validatePhone } from "./validatePhoneAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ VALIDATE_PHONE: "/mock-phone-endpoint" }));

describe("validatePhone", () => {
  beforeEach(() => jest.clearAllMocks());

  it("bypasses API for '0000000'", async () => {
    expect(await validatePhone("0000000")).toEqual({
      success: true, phoneValidation: { exists: true }
    });
    expect(apiClient).not.toHaveBeenCalled();
  });

  it("calls API with URL-encoded phone and returns data", async () => {
    const mockData = { success: true, phoneValidation: { exists: false } };
    (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

    expect(await validatePhone("1234567890")).toEqual(mockData);
    expect(apiClient).toHaveBeenCalledWith("get", "/mock-phone-endpoint?user_unique_id=1234567890");
  });

  it("throws a generic error if the API request fails", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    (apiClient as jest.Mock).mockRejectedValueOnce(new Error("API Failed"));
    await expect(validatePhone("error-phone")).rejects.toThrow("Error validating phone details");
  });
});