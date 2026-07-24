export const toBearerHeader = (token: string): HeadersInit => ({
  Authorization: `Bearer ${token}`,
});
