const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");
const PREDICT_PATH = "/transactions/predict";
const TIMEOUT_MS = 30000;

export class ApiError extends Error {
  constructor(kind, message) {
    super(message);
    this.kind = kind; // "network" | "timeout" | "http" | "invalid"
  }
}

// FastAPI validation errors come as { detail: [{ loc, msg }, ...] } or { detail: "text" }
function extractDetail(body) {
  if (!body || body.detail == null) return null;
  if (typeof body.detail === "string") return body.detail;
  if (Array.isArray(body.detail)) {
    return body.detail
      .map((d) => {
        const field = Array.isArray(d.loc) ? d.loc.filter((p) => p !== "body").join(".") : "";
        return field ? `${field}: ${d.msg}` : d.msg;
      })
      .join("; ");
  }
  return null;
}

function validateResponse(data) {
  const ok =
    data &&
    (data.prediction === 0 || data.prediction === 1) &&
    typeof data.prediction_label === "string" &&
    typeof data.fraud_probability === "number" &&
    data.fraud_probability >= 0 &&
    data.fraud_probability <= 1 &&
    ["Low", "Medium", "High"].includes(data.risk_level);
  if (!ok) {
    throw new ApiError("invalid", "The server returned a response in an unexpected format.");
  }
  return data;
}

export async function predictTransaction(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${PREDICT_PATH}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    if (err.name === "AbortError") {
      throw new ApiError("timeout", "The request timed out. Check that the backend is running and try again.");
    }
    throw new ApiError(
      "network",
      `Could not reach the API at ${API_BASE_URL}. Make sure the FastAPI server is running and CORS allows this origin.`
    );
  } finally {
    clearTimeout(timer);
  }

  let body = null;
  try {
    body = await response.json();
  } catch {
    /* non-JSON body */
  }

  if (!response.ok) {
    const detail = extractDetail(body);
    throw new ApiError("http", detail ? `Request failed (${response.status}): ${detail}` : `Request failed with status ${response.status}.`);
  }

  return validateResponse(body);
}

export { API_BASE_URL };
