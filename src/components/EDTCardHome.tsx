import { Image } from "expo-image";
import { Link } from "expo-router";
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
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.subject}>{c.subject}</Text>
          <Text style={styles.time}>{`${startTime} - ${endTime}`}</Text>
          <View style={styles.detailsRow}>
            <Text style={styles.details}>
              {`${(c.rooms ?? []).join(", ") || "-"} | ${(c.teachers ?? []).join(", ") || "-"}`}
            </Text>
            <Link href="/agenda">
              <View style={styles.arrowHitArea}>
                <Image
                  source={require("../../assets/tabsIcon/arrow.svg")}
                  style={styles.arrow}
                  tintColor="white"
                />
              </View>
            </Link>
          </View>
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
  card: {
    flex: 1,
    backgroundColor: theme.primary,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 10,
    gap: 5,
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    borderTopWidth: 1,
    borderColor: "white",
  },
  arrowHitArea: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  arrow: {
    width: 24,
    height: 24,
  },
  subject: {
    fontSize: 25,
    fontWeight: "600",
    color: "white",
    paddingTop: 15,
    paddingBottom: 5,
  },
  time: {
    color: "white",
    fontSize: 17,
  },
  details: {
    fontSize: 15,
    lineHeight: 20,
    color: "white",
    paddingVertical: 12,
    flex: 1,
  },
});
