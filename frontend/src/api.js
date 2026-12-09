const API_BASE = import.meta.env.VITE_API_URL || "/api/v1";

export async function api(path, { method = "GET", body, token, retry = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method, headers, ...(body ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new Error("Could not reach MoveSmart. Check that the backend is running.");
  }
  const result = await response.json().catch(() => ({}));
  if (response.status === 401 && retry && localStorage.getItem("movesmart.refreshToken")) {
    const refresh = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: localStorage.getItem("movesmart.refreshToken") }),
    }).then((r) => r.json()).catch(() => null);
    if (refresh?.data?.accessToken) {
      localStorage.setItem("movesmart.accessToken", refresh.data.accessToken);
      if (refresh.data.refreshToken) localStorage.setItem("movesmart.refreshToken", refresh.data.refreshToken);
      return api(path, { method, body, token: refresh.data.accessToken, retry: false });
    }
  }
  if (!response.ok || result.success === false) throw new Error(result.message || `Request failed (${response.status})`);
  return result;
}

export const fieldClass = "box-border h-[44px] w-full rounded-lg border border-line bg-white px-3 text-[14px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
