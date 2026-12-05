import { Stack } from "expo-router";
import { Image } from "react-native";
import theme from "../theme";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerTransparent: false,
          headerStyle: { backgroundColor: theme.background },
          headerTitle: () => (
            <Image
              source={require("../../assets/images/ISENT.png")}
              style={{ width: 120, height: 32 }}
              resizeMode="contain"
              accessibilityLabel="ISENT"
            />
          ),
        }}
      />
    </Stack>
  );
}
