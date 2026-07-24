import { useUser } from "@/features/user/use_user";
import { useStartup } from "@/hooks/use_start_up";
import { router, Stack } from "expo-router";
import { useEffect } from "react";
const RootNavigator = () => {
  const { userState } = useUser();
  const { splashComplete, setInitCompleted } = useStartup();
  // all init
  useEffect(() => {
    if (userState.loaded) {
      setInitCompleted();
    }
  }, [userState.loaded, setInitCompleted]);

  useEffect(() => {
    if (!splashComplete) {
      return;
    }
    if (!userState.loaded) {
      return;
    }
    if (!userState.isUserSynced) {
      router.replace("../auth/welcome_screen");
    } else {
      router.replace("../(tabs)/home_screen");
    }
  }, [splashComplete, userState]);

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default RootNavigator;
