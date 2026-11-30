import { StyleSheet, Text, View } from "react-native";
import theme from "../../theme";

export default function Life() {
  return (
    <View style={styles.container}>
      <Text>Student Life</Text>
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
