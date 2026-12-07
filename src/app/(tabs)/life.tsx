import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import EventCard from "../../components/EventCard";
import Title from "../../components/Title";
import theme from "../../theme";
import { StudentLifeEvent } from "../../types/life";

import loadedEvents from "../../data/life.json";

enum Filter {
  Upcoming,
  Past,
  Liked,
}

const events: StudentLifeEvent[] = loadedEvents as StudentLifeEvent[];
const now = Date.now();
const ALL = events;
const UPCOMING = events
  .filter((event) => Date.parse(event.date) >= now)
  .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
const PAST = events
  .filter((event) => Date.parse(event.date) < now)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export default function Life() {
  const [filter, setFilter] = useState<Filter>(Filter.Upcoming);
  const [likes, setLikes] = useState<string[]>([]);

  async function load_likes() {
    const loaded = await AsyncStorage.getItem("student-life-liked");
    if (loaded !== null) {
      setLikes(JSON.parse(loaded));
    }
  }
  useEffect(() => {
    load_likes();
  }, []);

  const events =
    filter === Filter.Upcoming
      ? UPCOMING
      : filter === Filter.Past
        ? PAST
        : ALL.filter((e) => likes.includes(e.id));

  async function toggleLike(id: string) {
    let new_likes: string[] = [];
    if (likes.includes(id)) {
      new_likes = likes.filter((n) => n !== id);
    } else {
      new_likes = [...likes, id];
    }
    setLikes(new_likes);
    await AsyncStorage.setItem("student-life-liked", JSON.stringify(new_likes));
  }

  return (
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
        <Pressable
          onPress={() => setFilter(Filter.Liked)}
          style={
            filter == Filter.Liked
              ? styles.filterBadgeActive
              : styles.filterBadgeInactive
          }
        >
          <Text
            style={{
              color: filter == Filter.Liked ? theme.white : theme.activeGray,
            }}
          >
            Liked
          </Text>
        </Pressable>
      </View>
      <FlatList
        data={events}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text>No events</Text>}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            liked={likes.includes(item.id)}
            onToggle={() => toggleLike(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: theme.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  filtersList: {
    marginVertical: 20,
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
    marginVertical: 15,
  },
});
