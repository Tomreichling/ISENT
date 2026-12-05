import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StudentLifeEvent } from "../../types/life";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import EventCardHome from "../../components/EventCardHome";
import GradeCard from "../../components/GradeCard";
import Login from "../../components/Login";
import Title from "../../components/Title";
import loadedEvents from "../../data/life.json";
import theme from "../../theme";
import { API_ENDPOINT, Grade } from "../../types/api";
import { Credentials } from "../../types/user";

export default function Index() {
  const [grade, setGrade] = useState<Grade[]>([]);
  const [credentials, setCredentials] = useState<Credentials | null>(null);
  const events: StudentLifeEvent[] = loadedEvents as StudentLifeEvent[];
  const now = Date.now();

  const nextEvent = events
    .filter((event) => Date.parse(event.date) >= now)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .slice(0, 1);

  async function load_credentials() {
    const storedCredentials = await AsyncStorage.getItem("credentials");
    if (storedCredentials !== null) {
      setCredentials(JSON.parse(storedCredentials) as Credentials);
    }
  }

  useEffect(() => {
    load_credentials();
  }, []);

  async function load_grade() {
    if (!credentials) {
      return;
    }
    const response = await fetch(`${API_ENDPOINT}/notations`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Token: credentials.token,
      },
    });

    const data = await response.json();
    setGrade(data);
  }

  useEffect(() => {
    load_grade();
  }, [credentials]);

  async function save_credentials(data: Credentials) {
    setCredentials(data);
    await AsyncStorage.setItem("credentials", JSON.stringify(data));
  }

  if (!credentials) {
    return <Login callback={(data) => save_credentials(data)} />;
  }

  if (grade === null) {
    return <ActivityIndicator />;
  }

  return (
    <View style={styles.container}>
      <Title label={`Hello !`} />
      <View style={{ flexDirection: "row" }}>
        <Text style={styles.title}> Latest Grades</Text>
        <Link href="/grades">
          <Image
            source={require("../../../assets/tabsIcon/arrow.svg")}
            style={{ width: 24, height: 24 }}
          />
        </Link>
      </View>
      <FlatList
        data={grade.slice(0, 2)}
        renderItem={({ item }) => (
          <GradeCard
            date={item.date}
            name={item.name}
            note={item.note}
            code={item.code}
          />
        )}
      />
      <FlatList
        data={nextEvent}
        ListEmptyComponent={<Text>No events</Text>}
        renderItem={({ item }) => <EventCardHome event={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    paddingHorizontal: 12,
    paddingTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.black,
    marginBottom: 10,
    marginRight: 20,
  },
});
