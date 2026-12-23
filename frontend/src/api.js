const BASE = import.meta.env.VITE_API_URL || "http://localhost:8001/api/v1/jobs";

export const STATUSES = ["applied", "waiting", "interviewing", "offer", "rejected"];

export async function request(path, { method = "GET", body } = {}) {
  const response = await fetch(BASE + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || "Something went wrong");
  return result.data;
}
