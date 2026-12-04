import { ActivityIndicator } from "react-native";
import theme from "../theme";

export default function Loading({ color }: { color?: string }) {
  return (
    <ActivityIndicator
      size="large"
      style={{ flex: 1 }}
      color={color ? color : theme.primary}
    />
  );
}
