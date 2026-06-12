export const authService = {
    setSession: (sessionId: string, durationInDays?: number): void => {
        let cookieString = `sessionId=${sessionId}; path=/; SameSite=Lax`;

        if (durationInDays) {
            const maxAgeSeconds = durationInDays * 24 * 60 * 60;
            cookieString += `; max-age=${maxAgeSeconds}`;
        }

        document.cookie = cookieString;
    },
    getSessionToken: (): string | null => {
        const match = document.cookie.match(new RegExp('(^|;| )sessionId=([^;]+)'));
        return match ? match[2] : null;
    },
    clearSession: (): void => {
        document.cookie = "sessionId=; path=/; max-age=0";
    }
}