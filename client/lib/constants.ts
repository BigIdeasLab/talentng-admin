/**
 * The base URL for the API.
 * It uses the `NEXT_PUBLIC_API_BASE_URL` environment variable if it's set.
 * Otherwise, it falls back to the production URL.
 * For local development, you can create a `.env.local` file in your `client` directory
 * and set `NEXT_PUBLIC_API_BASE_URL=http://localhost:3000`.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://talentng-backend.up.railway.app";
