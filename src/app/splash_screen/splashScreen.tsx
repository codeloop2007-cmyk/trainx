import { images } from "@/assets/images/image";
import { SplashScreen } from "@/components/feature/splashScreen/splashScreen";
import useQuote from "@/features/quote/use_quote";
import { useStartup } from "@/hooks/use_start_up";
import { useState } from "react";

const SplashScreenPage = () => {
  const { progress } = useStartup();
  const [randomQuote] = useState(useQuote().randomQuote);
  return (
    <SplashScreen
      background={images.splashScreenBg}
      categoryLabel="Mindset"
      loadingText="Ready For Training"
      loadingPercent={progress}
      quote={randomQuote}
    />
  );
};
export default SplashScreenPage;
