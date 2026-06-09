import { authService } from "./authService"

export const Logout = async () => {
    try {
        authService.clearSession();
        sessionStorage.clear();
        return true;
    } catch {
        return false;
    }
}