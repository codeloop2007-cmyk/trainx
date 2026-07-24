import React, { useState } from "react";
import * as WebBrowser from "expo-web-browser";
import { WelcomeScreen } from "@/components/feature/welcomeScreen/welcomeScreen";
import { Modal, View } from "react-native";
import { AuthView, AuthViewMode } from "@clerk/expo/native";

const WelcomeScreenPage = () => {
  const [authState, setAuthState] = useState<AuthViewMode | null>(null);
  const handleSignUp = () => {
    setAuthState("signUp");
  };

  const handleSignIn = () => {
    setAuthState("signIn");
  };

  const handleTermsPress = () => {
    // Open terms of service in browser
    WebBrowser.openBrowserAsync("https://trainx.com/terms");
  };

  const handlePrivacyPress = () => {
    // Open privacy policy in browser
    WebBrowser.openBrowserAsync("https://trainx.com/privacy");
  };

  return (
    <View>
      <WelcomeScreen
        onSignUp={handleSignUp}
        onSignIn={handleSignIn}
        onTerms={handleTermsPress}
        onPrivacy={handlePrivacyPress}
      />
      <Modal
        animationType="slide"
        visible={!(authState == null)}
        presentationStyle="pageSheet"
        onRequestClose={() => setAuthState(null)}
      >
        <AuthView
          mode={authState ? authState : "signInOrUp"}
          onDismiss={() => setAuthState(null)}
        />
      </Modal>
    </View>
  );
};

export default WelcomeScreenPage;
