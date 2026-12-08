import { Image } from "expo-image";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import theme from "../theme";
import { StudentLifeEvent } from "../types/life";

function formatEventDate(isoDate: string) {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return { day: "--", month: "---", time: "--:--" };
  }

  const day = date.toLocaleDateString("en-GB", { day: "2-digit" });
  const month = date
    .toLocaleDateString("en-GB", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { day, month, time };
}

export default function EventCard({
  event,
  liked,
  onToggle,
}: {
  event: StudentLifeEvent;
  liked: boolean;
  onToggle: any;
}) {
  const { day, month, time } = formatEventDate(event.date);

  const handleOpenUrl = async () => {
    if (!event.url) return;
    const supported = await Linking.canOpenURL(event.url);
    if (supported) {
      await Linking.openURL(event.url);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.dateBadge}>
          <Text style={styles.dateDay}>{day}</Text>
          <Text style={styles.dateMonth}>{month}</Text>
        </View>

        <View style={styles.headerText}>
          <Text style={styles.title} numberOfLines={2}>
            {event.title}
          </Text>
          {event.subtitle ? (
            <Text style={styles.subtitle} numberOfLines={2}>
              {event.subtitle}
            </Text>
          ) : null}
        </View>

        <Pressable onPress={onToggle}>
          {/*<Text>{liked ? "Liked ✓" : "Like"}</Text>*/}
          {liked ? (
            <Image
              source={require("../../assets/icons/heart-off.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={theme.primary}
            />
          ) : (
            <Image
              source={require("../../assets/icons/heart.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={theme.black}
            />
          )}
        </Pressable>
      </View>

      <View style={styles.metaContainer}>
        <Text style={styles.metaText}>🕒 {time}</Text>
        {event.place ? (
          <Text style={styles.metaText}>📍 {event.place}</Text>
        ) : null}
      </View>

      {event.content ? (
        <Text style={styles.content}>{event.content}</Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.metaText}>by {event.author}</Text>
        {event.url ? (
          <Pressable
            onPress={handleOpenUrl}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>
              {event.urlLabel || "En savoir plus"}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: theme.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dateBadge: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: theme.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  dateDay: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.white,
    lineHeight: 24,
  },
  dateMonth: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.white,
    letterSpacing: 0.5,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    color: theme.activeGray,
  },
  metaContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.activeGray,
  },
  metaText: {
    fontSize: 13,
    color: theme.activeGray,
    fontWeight: "500",
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.activeGray,
  },
  button: {
    alignSelf: "flex-end",
    backgroundColor: theme.primary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 4,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
});
