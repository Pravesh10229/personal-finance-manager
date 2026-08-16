const API_URL = "http://127.0.0.1:8000";


async function request(endpoint, options = {}) {
  const token = localStorage.getItem("access_token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // Don't send an old token to authentication endpoints
  const isAuthRequest =
    endpoint.startsWith("/auth/login") ||
    endpoint.startsWith("/auth/register");

  if (token && !isAuthRequest) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let data = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.detail ||
      `Request failed with status ${response.status}`;

    throw new Error(message);
  }

  return data;
}


export async function registerUser(userData) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}


export async function loginUser(username, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      username,
      password,
    }),
  });
}


export async function getDashboard() {
  return request("/dashboard/");
}


export async function getMonthlyDashboard(year, month) {
  return request(
    `/dashboard/monthly?year=${year}&month=${month}`
  );
}


export async function getCategorySummary() {
  return request("/dashboard/categories");
}


export async function getTransactions(filters = {}) {
  const params = new URLSearchParams();

  if (filters.transaction_type) {
    params.append(
      "transaction_type",
      filters.transaction_type
    );
  }

  if (filters.category) {
    params.append(
      "category",
      filters.category
    );
  }

  const query = params.toString();

  return request(
    `/transactions/${query ? `?${query}` : ""}`
  );
}


export async function createTransaction(transaction) {
  return request("/transactions/", {
    method: "POST",
    body: JSON.stringify(transaction),
  });
}


export async function updateTransaction(id, transaction) {
  return request(`/transactions/${id}`, {
    method: "PUT",
    body: JSON.stringify(transaction),
  });
}


export async function deleteTransaction(id) {
  return request(`/transactions/${id}`, {
    method: "DELETE",
  });
}


export function logout() {
  localStorage.removeItem("access_token");
}