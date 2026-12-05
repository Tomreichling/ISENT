import { View, Text, StyleSheet } from "react-native";
import theme from "../theme";

import { Class } from "../types/class";

export default function EDTCard({ c }: { c: Class }) {
  const startTime = new Date(c.start).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const endTime = new Date(c.end).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.startTime}>{startTime}</Text>
        <Text style={styles.endTime}>{endTime}</Text>
      </View>
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.subject}>{c.subject}</Text>
          <Text style={styles.details}>{c.type}</Text>
          <Text
            style={styles.details}
          >{`Rooms: ${c.rooms.join(", ") || "—"} | Teachers: ${c.teachers.join(", ") || "—"}`}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeContainer: {
    width: 90,
    justifyContent: "center",
    paddingLeft: 4,
  },
  startTime: {
    fontSize: 15,
    color: theme.black,
    fontWeight: "500",
  },
  endTime: {
    fontSize: 12,
    color: theme.activeGray,
    marginTop: 6,
  },
  card: {
    flex: 1,
    height: 100,
    backgroundColor: theme.lightRed,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 10,
  },
  subject: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.primary,
  },
  details: {
    fontSize: 15,
    color: theme.primary,
    marginTop: 10,
  },
});
