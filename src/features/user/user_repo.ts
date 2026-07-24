import { request } from "@/core/utils/request";
import { toBearerHeader } from "@/core/utils/to_bearer_header";
import { Result } from "@/types/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
const IS_USER_SYNCED = "IS_USER_SYNCED";
const userRoute = "/user";

async function isUserSynced(): Promise<boolean> {
  return (await AsyncStorage.getItem(IS_USER_SYNCED)) !== null;
}

async function deleteUserCache(): Promise<void> {
  await AsyncStorage.removeItem(IS_USER_SYNCED);
}

async function syncUser(token: string): Promise<Result<boolean>> {
  const route = userRoute + "/sync";
  const headers = toBearerHeader(token);
  const result = await request({ method: "POST", route, headers });
  if (!result.success) {
    return { success: false, error: result.error };
  }
  await AsyncStorage.setItem(IS_USER_SYNCED, "true");
  return { success: true, data: true };
}
export const userRepo = {
  deleteUserCache,
  syncUser,
  isUserSynced,
};
