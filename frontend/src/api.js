
const API_BASE_URL = "http://127.0.0.1:5000";

async function request(endpoint, data) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error || "Request failed");
  }

  return result;
}

export function registerUser(email, salt, auth_key) {
  return request("/api/register", { email, salt, auth_key });
}

export function getSalt(email) {
  return request("/api/salt", { email });
}

export function loginUser(email, auth_key) {
  return request("/api/login", { email, auth_key });
}

