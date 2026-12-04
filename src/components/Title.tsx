import { Image, StyleSheet, Text, View } from "react-native";
import theme from "../theme";

interface TitleElement {
  label: string;
}

export default function Title({ label }: TitleElement) {
  return <Text style={styles.title}>{label}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontWeight: "600",
    fontSize: 33,
    marginVertical: 10,
    color: theme.black,
    paddingLeft: 5,
  },
});
