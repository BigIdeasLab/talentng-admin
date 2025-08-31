import { API_BASE_URL } from "./constants";

export type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface RequestOptions {
  method?: HttpMethod;
  token?: string | null;
  body?: any;
  query?: Record<string, string | number | boolean | undefined | null>;
  headers?: Record<string, string>;
}

function buildQuery(query?: RequestOptions["query"]) {
  if (!query) return "";
  const params = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    params.append(k, String(v));
  });
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export async function apiRequest<T = any>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", token, body, query, headers = {} } = options;
  const url = `${API_BASE_URL}${path}${buildQuery(query)}`;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let errText: any;
    try {
      errText = await res.json();
    } catch (e) {
      errText = await res.text();
    }
    throw new Error(
      typeof errText === "string"
        ? errText
        : errText?.message || `Request failed with ${res.status}`,
    );
  }

  try {
    return (await res.json()) as T;
  } catch {
    // No JSON body
    return undefined as unknown as T;
  }
}

export const apiGet = <T = any>(
  path: string,
  token?: string | null,
  query?: RequestOptions["query"],
) => apiRequest<T>(path, { method: "GET", token: token ?? undefined, query });
