import React from "react";
import { View, Text, StyleSheet } from "react-native";
import theme from "../theme";

import { Agenda } from "../types/api";

export default function EDTCard({
  start,
  end,
  subject,
  rooms,
  teachers,
}: Agenda) {
  const startTime = new Date(start).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const endTime = new Date(end).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  // const room = rooms.join(", ");
  // const teacher = teachers.join(", ");

  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.startTime}>{startTime}</Text>
        <Text style={styles.endTime}>{endTime}</Text>
      </View>
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.subject}>{subject}</Text>
          {/* <Text style={styles.details}>{`Salle ${room} | ${teacher}`}</Text> */}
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
