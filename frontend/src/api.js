
const API_BASE_URL = "http://127.0.0.1:5000";

async function request(endpoint, { method = "POST", data, token } = {}) {
  const headers = {};

  if (data !== undefined) {
    headers["Content-Type"] = "application/json";
  }
    
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = { method, headers };

  if (data !== undefined) {
    options.body = JSON.stringify(data);
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  } catch {
    throw new Error("Cannot reach the server");
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(result.error || "Request failed");
    error.status = response.status;
    throw error;
  }

  return result
}

export function registerUser(email, salt, auth_key) {
  return request("/api/register", {data: { email, salt, auth_key }});
}

export function getSalt(email) {
  return request("/api/salt", {data: { email }});
}

export function loginUser(email, auth_key) {
  return request("/api/login", {data: { email, auth_key }});
}

export async function saveVault(token, blob) {
  return request("/api/vault", {
    method: "POST",
    token,
    data: blob
  })
}

export async function loadVault(token) {
  const result = await request("/api/vault", { method: "GET", token });

  if (result.empty === true) {
    return null;
  }

  return { iv: result.iv, ciphertext: result.ciphertext };
}

export async function logoutUser(token) {
  return request("/api/logout", {
    method: "POST",
    token
  })
}

