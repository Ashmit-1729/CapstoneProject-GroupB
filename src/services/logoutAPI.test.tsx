import { Logout } from "./logoutAPI";
import { authService } from "./authService";

jest.mock("./authService", () => ({
  authService: { clearSession: jest.fn() }
}));

describe("Logout", () => {
  const sessionSpy = jest.spyOn(Storage.prototype, "clear");

  beforeEach(() => jest.clearAllMocks());

  it("clears session data and returns true on success", async () => {
    expect(await Logout()).toBe(true);
    expect(authService.clearSession).toHaveBeenCalled();
    expect(sessionSpy).toHaveBeenCalled();
  });

  it("returns false and aborts if an error occurs", async () => {
    (authService.clearSession as jest.Mock).mockImplementationOnce(() => { 
      throw new Error(); 
    });

    expect(await Logout()).toBe(false);
    expect(sessionSpy).not.toHaveBeenCalled();
  });
});