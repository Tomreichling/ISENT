import { FlatList, StyleSheet, Text, View, Pressable } from "react-native";
import { useState } from "react";

import Title from "../../components/Title";
import EventCard from "../../components/EventCard";
import { StudentLifeEvent } from "../../types/life";
import theme from "../../theme";

import loadedEvents from "../../data/life.json";

enum Filter {
  Upcoming,
  Past,
}

const events: StudentLifeEvent[] = loadedEvents as StudentLifeEvent[];
const now = Date.now();
const UPCOMING = events
  .filter((event) => Date.parse(event.date) >= now)
  .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
const PAST = events
  .filter((event) => Date.parse(event.date) < now)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export default function Life() {
  const [filter, setFilter] = useState<Filter>(Filter.Upcoming);

  const events = filter === Filter.Upcoming ? UPCOMING : PAST;

  const HEADER = (
    <View style={styles.container}>
      <Title label={`Student life & events`} />
      <Text>Meet. Share. Have fun.</Text>
      <View style={styles.filtersList}>
        <Pressable
          onPress={() => setFilter(Filter.Upcoming)}
          style={
            filter == Filter.Upcoming
              ? styles.filterBadgeActive
              : styles.filterBadgeInactive
          }
        >
          <Text
            style={{
              color: filter == Filter.Upcoming ? theme.white : theme.activeGray,
            }}
          >
            Upcoming events
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setFilter(Filter.Past)}
          style={
            filter == Filter.Past
              ? styles.filterBadgeActive
              : styles.filterBadgeInactive
          }
        >
          <Text
            style={{
              color: filter == Filter.Past ? theme.white : theme.activeGray,
            }}
          >
            Past events
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <FlatList
      data={events}
      contentContainerStyle={styles.container}
      ListHeaderComponent={HEADER}
      ListEmptyComponent={<Text>No events</Text>}
      keyExtractor={(item) => String(item.date)}
      renderItem={({ item }) => <EventCard key={item.date} event={item} />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  filtersList: {
    marginTop: 20,
    flexDirection: "row",
    gap: 10,
  },
  filterBadgeInactive: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 100,
    borderColor: theme.activeGray,
  },
  filterBadgeActive: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 100,
    backgroundColor: theme.activeGray,
    borderColor: theme.activeGray,
  },
  events: {
    marginTop: 15,
  },
});
