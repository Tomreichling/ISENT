import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import EDTCard from "../../components/EDTCard";
import { Agenda, API_ENDPOINT } from "../../types/api";
import theme from "../../theme";
import Loading from "../../components/Loading";
import { useCredentials, logout } from "../../utils/credentials";

export default function AgendaScreen() {
  const [courses, setCourses] = useState<Agenda[] | null>(null);

  const credentials = useCredentials();

  async function load_agenda() {
    if (!credentials) {
      return;
    }

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const response = await fetch(
      `${API_ENDPOINT}/agenda?start=${startOfDay.getTime()}&end=${endOfDay.getTime()}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Token: credentials.token,
        },
      },
    );
    if (!response.ok) {
      await logout();
      return;
    }

    const events = await response.json();

    const agenda = events.map((event: Agenda): Agenda => ({
      ...event,
      // rooms: Array.isArray(event.rooms) ? event.rooms : [],
      // teachers: Array.isArray(event.teachers) ? event.teachers : [],
    }));

    setCourses(agenda);
  }

  useEffect(() => {
    load_agenda();
  }, [credentials]);

  if (!credentials) {
    return null;
  }

  if (!courses) {
    return <Loading />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>Agenda</Text>
      <View style={styles.cardsContainer}>
        {courses.map((course) => (
          <EDTCard key={course.id} {...course} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  cardsContainer: {
    gap: 12,
  },
  contentContainer: {
    gap: 20,
    padding: 20,
  },
});
