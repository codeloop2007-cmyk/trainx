import { request } from "./request";

const route = "/health";
export const checkServerHealth = async () => {
  const health = await request({ method: "GET", route });
  return health.success;
};
