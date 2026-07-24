import { UserButton } from "@clerk/expo/native";
import { Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View>
      <Text>HomeScreen</Text>
      <UserButton></UserButton>
    </View>
  );
};

export default HomeScreen;
