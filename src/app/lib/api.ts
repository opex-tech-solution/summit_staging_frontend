const DEVELOPMENT_ENDPOINT_URL = "http://localhost:4053";
const PRODUCTION_ENDPOINT_URL = "";

export async function api(
  environment: string,
  endpoint: string,
  method: "GET" | "POST" = "GET",
  body?: unknown,
  with_credentials: boolean = false
) {
  const BACKEND_URL =
    environment === "development"
      ? DEVELOPMENT_ENDPOINT_URL
      : PRODUCTION_ENDPOINT_URL;

  if (!BACKEND_URL) {
    throw new Error("Backend URL is not configured");
  }

  const response = await fetch(
    `${BACKEND_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: with_credentials ? "include" : "omit",
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    }
  );

  const data = await response.json().catch(() => null);

  return {
    status: response.status,
    ok: response.ok,
    data,
  };
}
