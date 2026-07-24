import { config } from "@/core/configs/config";
import { checkServerHealth } from "@/core/utils/check_server_health";
import { UserProvider } from "@/features/user/use_user";
import { useAppFonts } from "@/hooks/use_font";
import { StartupProvider } from "@/hooks/use_start_up";
import { ThemeProvider } from "@/hooks/use_theme";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import RootNavigator from "../navigation/root_navigator";

const RootLayout = () => {
  const { fontsLoaded } = useAppFonts();
  if (!fontsLoaded) {
    return null;
  }
  const logStatus = async () => {
    if (await checkServerHealth()) {
      console.log("server is running");
    } else {
      console.error("server is not running ");
    }
  };
  if (config.env === "development") {
    console.log("running in development");
    logStatus();
  }

  return (
    <ThemeProvider>
      <ClerkProvider
        publishableKey={config.clerk.publishableKey}
        tokenCache={tokenCache}
      >
        <UserProvider>
          <StartupProvider>
            <RootNavigator />
          </StartupProvider>
        </UserProvider>
      </ClerkProvider>
    </ThemeProvider>
  );
};

export default RootLayout;
