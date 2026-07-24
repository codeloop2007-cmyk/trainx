import { HttpMethod, Result } from "@/types/types";
import { config } from "../configs/config";

export async function request<T>({
  route,
  method,
  headers,
  body,
}: {
  route: string;
  method: HttpMethod;
  headers?: HeadersInit;
  body?: BodyInit;
}): Promise<Result<T>> {
  try {
    const response = await fetch(config.http.url + route, {
      method,
      headers,
      body,
    });

    if (!response.ok) {
      let message = response.statusText;

      try {
        const error = await response.json();
        message = error.error ?? error.message ?? message;
      } catch {}

      return {
        success: false,
        error: message,
      };
    }

    return {
      success: true,
      data: (await response.json()) as T,
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
