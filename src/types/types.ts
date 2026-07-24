export type Result<T> =
  | {
      success: true;
      data: T;
    }
  | { success: false; error: string };

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type HttpHeaders = {
  Authorization?: string;
  "Content-Type"?: string;
  Accept?: string;
  [key: string]: string | undefined;
};
