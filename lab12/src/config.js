// The API base address comes from the .env file (VITE_API_URL).
// Vite only exposes variables that start with VITE_ to the browser.
export const API_URL = import.meta.env.VITE_API_URL ?? 'https://jsonplaceholder.typicode.com';

export const POSTS_PER_PAGE = 5;
