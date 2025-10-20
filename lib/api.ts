// lib/api.ts

const API_URL = '/api';
const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};
export async function apiFetch(
  url: string,
  options: RequestInit = {}
){
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${url}`, { ...options, headers });
  
   if (response.status === 204) {
    return null; 
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid server response");
  }

  if (!response.ok) {
    console.error("❌ API Error:", result);
    throw new Error(result.message || "Request failed");
  }
  return result;

}

// 🔹 Register API
export async function apiRegister(data: {name: string,email: string; password: string }) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

// 🔹 Login API
export async function apiLogin(data:{email: string; password: string }) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 Optional: Logout (clear token)
export function apiLogout() {
  localStorage.removeItem("token");
}

export const updateUser = async (userId: number, data: { name?: string; bio?: string})=> {
  return apiFetch(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};