import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StudentLifeEvent } from "../../types/life";

import { FlatList, StyleSheet, Text, View } from "react-native";
import EventCardHome from "../../components/EventCardHome";
import GradeCard from "../../components/GradeCard";
import Loading from "../../components/Loading";
import Title from "../../components/Title";
import loadedEvents from "../../data/life.json";
import theme from "../../theme";
import { API_ENDPOINT, Grade } from "../../types/api";
import { logout, useCredentials } from "../../utils/credentials";

export default function Index() {
  const [grade, setGrade] = useState<Grade[] | null>(null);
  const events: StudentLifeEvent[] = loadedEvents as StudentLifeEvent[];
  const now = Date.now();

  const nextEvent = events
    .filter((event) => Date.parse(event.date) >= now)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .slice(0, 1);

  const credentials = useCredentials();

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
    if (!response.ok) {
      await logout();
      return;
    }
    const data = await response.json();
    setGrade(data);
  }

  useEffect(() => {
    load_grade();
  }, [credentials]);

  if (!credentials) {
    return null;
  }

  const firstName = credentials.username.split(".")[0];
  const betterFirstName =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase(); //We just want to put the first letter to UpperCase with this

  return (
    <View style={styles.container}>
      <Title label={`Hello ${betterFirstName} !`} />
      <View style={{ flexDirection: "row" }}>
        <Text style={styles.title}> Latest Grades</Text>
        <Link href="/grades">
          <Image
            source={require("../../../assets/tabsIcon/arrow.svg")}
            style={{
              width: 24,
              height: 24,
              justifyContent: "center",
            }}
          />
        </Link>
      </View>
      {grade === null ? (
        <Loading />
      ) : (
        <FlatList
          data={grade.slice(0, 2)}
          ListEmptyComponent={<Text>No grades</Text>}
          renderItem={({ item }) => (
            <GradeCard
              date={item.date}
              name={item.name}
              note={item.note}
              code={item.code}
            />
          )}
        />
      )}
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
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.black,
    marginBottom: 10,
    marginRight: 20,
  },
});
