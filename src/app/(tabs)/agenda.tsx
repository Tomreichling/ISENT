import { StyleSheet, Text, View } from "react-native";
import theme from "../../theme";

export default function Agenda() {
  return (
    <View style={styles.container}>
      <Text>Your agenda</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
