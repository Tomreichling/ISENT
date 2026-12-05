import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import EDTCard from "../../components/EDTCard";
import { Agenda, API_ENDPOINT } from "../../types/api";
import theme from "../../theme";
import Loading from "../../components/Loading";
import { useCredentials, logout } from "../../utils/credentials";
import { Class, DEFAULT_CLASS } from "../../types/class";

export default function AgendaScreen() {
  const [courses, setCourses] = useState<Agenda[] | null>(null);
  const [classes, setClasses] = useState<Class[] | null>(null);

  const credentials = useCredentials();

  async function load_class_info(id: string): Promise<Class> {
    if (!credentials) {
      return DEFAULT_CLASS;
    }

    const response = await fetch(`${API_ENDPOINT}/agenda/event/${id}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Token: credentials.token,
      },
    });
    if (!response.ok) {
      await logout();
      return DEFAULT_CLASS;
    }

    const data = await response.json();
    return data as Class;
  }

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

    const events = (await response.json()) as Agenda[];

    const classes: Class[] = await Promise.all(
      events.map(async (event) => {
        const c = await load_class_info(event.id);
        return { ...c, start: event.start, end: event.end };
      }),
    );

    setCourses(events);
    setClasses(classes);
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
        {classes && classes.map((c) => <EDTCard key={c.id} c={c} />)}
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
