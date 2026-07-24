import { useFonts } from "expo-font";
import { Anton_400Regular } from "@expo-google-fonts/anton";
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_700Bold,
} from "@expo-google-fonts/jetbrains-mono";
import {
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
} from "@expo-google-fonts/be-vietnam-pro";

export const useAppFonts = () => {
  const [loaded, error] = useFonts({
    Anton_400Regular,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    "Anton": Anton_400Regular,
    "Be Vietnam Pro": BeVietnamPro_400Regular,
    "JetBrains Mono": JetBrainsMono_400Regular,
  });

  return {
    fontsLoaded: loaded,
    fontError: error,
  };
};
