export const authService = {
    setSession: (sessionId: string): void => {
        document.cookie = `sessionId=${sessionId}; path=/; SameSite=Lax`
    },
    getSessionToken: (): string | null => {
        const match = document.cookie.match(new RegExp('(^|;| )sessionId=([^;]+)'));
        return match ? match[2] : null;
    },
    clearSession: (): void => {
        document.cookie = "sessionId=; path=/; max-age=0";
    }
}