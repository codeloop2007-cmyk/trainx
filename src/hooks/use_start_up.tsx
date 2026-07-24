// contexts/StartupContext.tsx
import { OutsideProviderError } from "@/core/errors/errors";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Animated, Easing } from "react-native";

// ============ TYPES ============

// Type for the context value
interface StartupContextType {
  loaded: boolean;
  splashComplete: boolean;
  progress: Animated.Value;
  setInitCompleted: () => void;
}

// Type for provider props
interface StartupProviderProps {
  children: ReactNode;
}

// ============ CONTEXT ============

const StartupContext = createContext<StartupContextType | undefined>(undefined);

// ============ HOOK ============

export const useStartup = (): StartupContextType => {
  const context = useContext(StartupContext);

  if (!context) {
    throw new OutsideProviderError("startup");
  }

  return context;
};

// ============ PROVIDER ============

export const StartupProvider = ({ children }: StartupProviderProps) => {
  const [initCompleted, setInitCompleted] = useState<boolean>(false);
  const [firstAnimationComplete, setFirstAnimationComplete] =
    useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [splashComplete, setSplashComplete] = useState<boolean>(false);
  const progress = useMemo(() => new Animated.Value(0), []);
  // First animation: Fast start, slow end (0% to 85%)
  useEffect(() => {
    Animated.timing(progress, {
      toValue: 85,
      duration: 3000,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start(() => {
      setFirstAnimationComplete(true);
    });
  }, []);

  // Second animation: Linear (85% to 100%)
  useEffect(() => {
    if (!firstAnimationComplete || !initCompleted) {
      return;
    }

    Animated.timing(progress, {
      toValue: 100,
      duration: 1000,
      easing: Easing.in(Easing.linear),
      useNativeDriver: false,
    }).start(() => {
      setLoaded(true);
      // Give a small delay before marking splash as complete
      setTimeout(() => {
        setSplashComplete(true);
      }, 300);
    });
  }, [firstAnimationComplete, initCompleted]);

  const value: StartupContextType = {
    loaded,
    progress: progress,
    setInitCompleted: () => {
      setInitCompleted(true);
    },
    splashComplete,
  };

  return (
    <StartupContext.Provider value={value}>{children}</StartupContext.Provider>
  );
};
