/**
 * App config – env and base URLs (COSMONYX style)
 */
export const config = {
  API_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  BASE_FE_URL: typeof window !== "undefined" ? window.location.origin : process.env.NEXT_PUBLIC_APP_URL || "",
};
