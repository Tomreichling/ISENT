import { StyleSheet, Text, View } from "react-native";
import theme from "../theme";

interface GradeCardElement {
  date: string;
  name: string;
  note: string;
  code: string;
}

export default function GradeCard({
  date,
  name,
  note,
  code,
}: GradeCardElement) {
  return (
    <View style={styles.card}>
      <View style={styles.containerLeft}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={[styles.badgeValue, { color: theme.secondary }]}>
          {note}
        </Text>
        <Text style={styles.badgeMax}>/ 20</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: theme.white,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  containerLeft: {
    flex: 1,
    marginHorizontal: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  code: {
    fontSize: 10,
    color: theme.inactive,
    marginBottom: 4,
  },
  date: {
    fontSize: 11,
    color: theme.inactive,
  },
  badge: {
    width: 62,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: theme.lightRed,
    justifyContent: "center",
  },
  badgeValue: {
    fontSize: 22,
    fontWeight: "500",
  },
  badgeMax: {
    fontSize: 10,
    color: theme.inactive,
  },
});
