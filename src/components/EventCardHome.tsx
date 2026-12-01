import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import theme from "../theme";
import { StudentLifeEvent } from "../types/life";

function formatEventDate(isoDate: string) {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return { day: "--", month: "---", time: "--:--" };
  }

  const day = date.toLocaleDateString("en-US", { day: "2-digit" });
  const month = date
    .toLocaleDateString("en-US", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { day, month, time };
}

export default function EventCardHome({ event }: { event: StudentLifeEvent }) {
  const { day, month, time } = formatEventDate(event.date);
  return (
    <View style={styles.laVie}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title1}>LIFE NEVER STOP WITH CLASS</Text>

        <Text style={styles.title2}>{event.title}</Text>
        <Text style={styles.descr}>
          {day} {month} | {event.place}
        </Text>
      </View>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Link href="/life">
          <Image
            source={require("../../assets/tabsIcon/arrow.svg")}
            style={{ width: 24, height: 24 }}
          />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  laVie: {
    backgroundColor: theme.lightGray,
    borderRadius: 20,
    flexDirection: "row",
    padding: 20,
    marginVertical: 10,
  },
  title1: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.inactive,
  },
  title2: {
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 5,
  },
  descr: {
    fontSize: 11,
    color: theme.inactive,
  },
});
