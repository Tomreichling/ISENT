import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import EDTCard from "../../components/EDTCard";
import Login from "../../components/Login";
import { Agenda, API_ENDPOINT } from "../../types/api";
import { Credentials } from "../../types/user";
import theme from "../../theme";

export default function AgendaScreen() {
  const [courses, setCourses] = useState<Agenda[] | null>(null);
  const [credentials, setCredentials] = useState<Credentials | null>(null);

  async function load_credentials() {
    const storedCredentials = await AsyncStorage.getItem("credentials");
    if (storedCredentials !== null) {
      setCredentials(JSON.parse(storedCredentials) as Credentials);
    }
  }

  useEffect(() => {
    load_credentials();
  }, []);

  async function save_credentials(data: Credentials) {
    setCredentials(data);
    await AsyncStorage.setItem("credentials", JSON.stringify(data));
  }

  if (!credentials) {
    return <Login callback={(data) => save_credentials(data)} />;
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

    const events = await response.json();

    const agenda = events.map((event: Agenda): Agenda => ({
      ...event,
      subject: event.title,
      // rooms: Array.isArray(event.rooms) ? event.rooms : [],
      // teachers: Array.isArray(event.teachers) ? event.teachers : [],
    }));

    setCourses(agenda);
  }

  useEffect(() => {
    load_agenda();
  }, [credentials]);

  if (courses === null) {
    return <ActivityIndicator />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>Agenda</Text>
      <View style={styles.containerEDT}>
        <Text>Emploi du temps</Text>
      </View>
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
  containerEDT: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: theme.white,
    backgroundColor: theme.white,
    borderRadius: 5,
    padding: 4,
  },
  cardsContainer: {
    gap: 12,
  },
  contentContainer: {
    gap: 20,
    padding: 20,
  },
});
