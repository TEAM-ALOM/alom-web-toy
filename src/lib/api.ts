// API를 부르는 함수예요. 이 파일은 고치지 않아요.

const SERVER_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:9090";

/** 응답이 실패(400번대, 500번대)했을 때 던지는 에러예요. `error.status` 로 상태 코드를 볼 수 있어요. */
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/**
 * fetch 를 조금 감싼 함수예요. 서버 컴포넌트에서든 클라이언트 컴포넌트에서든 똑같이 써요.
 *
 * - 서버에서 부르면 가짜 API 서버(localhost:9090)로 바로 보내요
 * - 브라우저에서 부르면 /api/... 로 보내고, Next가 가짜 API 서버로 넘겨줘요
 * - 실패 응답이면 ApiError 를 던져요
 *
 * @example
 * const club = await apiFetch<Club>("/api/club");
 *
 * @example
 * await apiFetch("/api/applications", {
 *   method: "POST",
 *   body: JSON.stringify(form),
 * });
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = typeof window === "undefined" ? SERVER_BASE_URL : "";

  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API 요청 실패: ${res.status} ${path}`);
  }

  return res.json() as Promise<T>;
}
