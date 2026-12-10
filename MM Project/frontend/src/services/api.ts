
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/",

  withCredentials: true,
  withXSRFToken: true,

  xsrfCookieName: "csrftoken",
  xsrfHeaderName: "X-CSRFToken",

  headers: {
    Accept: "application/json",
  },
});

// Initialize Django CSRF cookie
export async function initializeCSRF(): Promise<void> {
  await api.get("csrf/");
}

// Get the logged-in user's mentee profile
export async function getMenteeProfile() {
  const response = await api.get("mentee/profile/");
  return response.data;
}

// Save or update mentee draft
export async function saveMenteeDraft(data: FormData) {
  await initializeCSRF();

  const response = await api.patch("mentee/profile/", data);

  return response.data;
}

// Submit mentee form
export async function submitMenteeForm(data: FormData) {
  await initializeCSRF();

  const response = await api.post("mentee/submit/", data);

  return response.data;
}

export default api;
