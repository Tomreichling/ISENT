import { useEffect, useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import theme from "../../theme";
import {
  getClassEventDetails,
  removeClassEventDetails,
} from "../../utils/classEventStore";

function formatDateTime(value: string): string {
  const date = new Date(value);
  return date.toTimeString();
}

function formatList(values: string[]): string {
  return values.length > 0 ? values.join(", ") : "-";
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "-"}</Text>
    </View>
  );
}

export default function ClassEvent() {
  const { eventKey } = useLocalSearchParams<{ eventKey: string }>();
  const event = getClassEventDetails(eventKey);

  useEffect(() => removeClassEventDetails(eventKey), [eventKey]);

  if (!event) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.value}>Unavailable. An error occurred.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>{event.courseName || event.title}</Text>
      {event.courseName && event.title !== event.courseName && (
        <Text style={styles.subtitle}>{event.title}</Text>
      )}

      <View style={styles.detailsCard}>
        <DetailRow label="Subject" value={event.subject} />
        <DetailRow label="Type" value={event.type} />
        <DetailRow label="Module" value={event.module} />
        <DetailRow label="Start" value={formatDateTime(event.start)} />
        <DetailRow label="End" value={formatDateTime(event.end)} />
        <DetailRow label="Room(s)" value={formatList(event.rooms)} />
        <DetailRow label="Teacher(s)" value={formatList(event.teachers)} />
        <DetailRow
          label={`Groups (${event.groups.length})`}
          value={formatList(event.groups)}
        />
        <DetailRow
          label={`Students (${event.students.length})`}
          value={formatList(event.students)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  contentContainer: {
    gap: 20,
    padding: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: theme.background,
  },
  title: {
    color: theme.black,
    fontSize: 26,
    fontWeight: "bold",
  },
  subtitle: {
    color: theme.activeGray,
    fontSize: 15,
  },
  detailsCard: {
    backgroundColor: theme.white,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  row: {
    gap: 6,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.activeGray,
  },
  label: {
    color: theme.activeGray,
    fontSize: 13,
  },
  value: {
    color: theme.black,
    fontSize: 16,
  },
});
