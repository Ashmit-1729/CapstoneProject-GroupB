import { uploadPictureAPI } from "./uploadPictureAPI";
import { apiClient } from "src/api/apiClient";

jest.mock("src/api/apiClient", () => ({ apiClient: jest.fn() }));
jest.mock("src/api/endpoints", () => ({ UPDATE_PICTURE: "/mock-update-picture" }));

describe("uploadPictureAPI", () => {
  beforeEach(() => jest.clearAllMocks());

  it("calls API with the image link and returns data on success", async () => {
    const mockData = { success: true, image_link: "link" };
    (apiClient as jest.Mock).mockResolvedValueOnce({ data: mockData });

    expect(await uploadPictureAPI("test-image-data")).toEqual(mockData);
    expect(apiClient).toHaveBeenCalledWith(
      "get", 
      "/mock-update-picture?image_link=test-image-data"
    );
  });

  it("throws a generic error and logs to console if the API fails", async () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    (apiClient as jest.Mock).mockRejectedValueOnce(new Error("Network Error"));
    await expect(uploadPictureAPI("error-data")).rejects.toThrow("Error updating profile picture");
  });
});