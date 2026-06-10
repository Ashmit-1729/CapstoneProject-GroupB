import { authService } from "./authService";

describe("authService", () => {
  beforeEach(() => {
    document.cookie.split(";").forEach(c => {
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, `=;expires=${new Date(0).toUTCString()};path=/`);
    });
  });

  it("sets the sessionId cookie", () => {
    authService.setSession("test-token-123");
    expect(document.cookie).toContain("sessionId=test-token-123");
  });

  it("retrieves the session token and ignores irrelevant cookies", () => {
    document.cookie = "theme=dark; path=/";
    document.cookie = "sessionId=test-token-456; path=/";
    document.cookie = "analytics=true; path=/";
    
    expect(authService.getSessionToken()).toBe("test-token-456");
  });

  it("returns null if the cookie is empty or missing", () => {
    document.cookie = "theme=dark; path=/";
    expect(authService.getSessionToken()).toBeNull();
  });

  it("clears the session completely", () => {
    authService.setSession("token-to-delete");
    authService.clearSession();
    
    expect(authService.getSessionToken()).toBeNull();
    expect(document.cookie).not.toContain("sessionId=");
  });
});