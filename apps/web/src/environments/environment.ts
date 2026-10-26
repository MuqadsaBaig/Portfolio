declare global {
  interface Window {
    __PORTFOLIO_CONFIG__?: { apiUrl?: string };
  }
}

export const environment = {
  apiUrl: window.__PORTFOLIO_CONFIG__?.apiUrl || "http://localhost:3000/api",
} as const;
