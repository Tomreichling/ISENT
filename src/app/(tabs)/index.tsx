import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StudentLifeEvent } from "../../types/life";
import EDTCardHome from "@/components/EDTCardHome";

import { FlatList, StyleSheet, Text, View } from "react-native";
import EventCardHome from "../../components/EventCardHome";
import GradeCard from "../../components/GradeCard";
import Loading from "../../components/Loading";
import Title from "../../components/Title";
import loadedEvents from "../../data/life.json";
import theme from "../../theme";
import { Agenda, API_ENDPOINT, Grade } from "../../types/api";
import { Class, DEFAULT_CLASS } from "../../types/class";
import { logout, useCredentials } from "../../utils/credentials";

export default function Index() {
  const [grade, setGrade] = useState<Grade[] | null>(null);
  const [nextCourse, setNextCourse] = useState<Class | null>(null);
  const [nextCourseLoading, setNextCourseLoading] = useState(true);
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

  async function load_next_course() {
    if (!credentials) {
      return;
    }

    setNextCourseLoading(true);
    setNextCourse(null);

    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    try {
      const response = await fetch(
        `${API_ENDPOINT}/agenda?start=${start.getTime()}&end=${end.getTime()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Token: credentials.token,
          },
        },
      );

      if (response.status === 401 || response.status === 403) {
        await logout();
        return;
      }

      if (!response.ok) {
        setNextCourse(null);
        return;
      }

      const agenda = (await response.json()) as Agenda[];
      const nextEvent = agenda
        .filter((event) => Date.parse(event.start) >= Date.now())
        .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))[0];

      if (!nextEvent) {
        setNextCourse(null);
        return;
      }

      const classResponse = await fetch(
        `${API_ENDPOINT}/agenda/event/${nextEvent.id}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Token: credentials.token,
          },
        },
      );

      if (classResponse.status === 401 || classResponse.status === 403) {
        await logout();
        return;
      }

      if (!classResponse.ok) {
        setNextCourse({
          ...DEFAULT_CLASS(nextEvent.id),
          start: nextEvent.start,
          end: nextEvent.end,
          subject: nextEvent.title,
        });
        return;
      }

      const classData = (await classResponse.json()) as Class;
      setNextCourse({
        ...(classData.courseName ? classData : DEFAULT_CLASS(nextEvent.id)),
        id: nextEvent.id,
        start: nextEvent.start,
        end: nextEvent.end,
        subject: classData.courseName ? classData.subject : nextEvent.title,
      });
    } catch {
      setNextCourse(null);
    } finally {
      setNextCourseLoading(false);
    }
  }

  useEffect(() => {
    void load_grade();
    void load_next_course();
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

      <View style={styles.containerAgenda}>
        <Text style={styles.title}>Next Course</Text>
        {nextCourseLoading ? (
          <Loading />
        ) : nextCourse ? (
          <EDTCardHome c={nextCourse} />
        ) : (
          <Text>No upcoming course</Text>
        )}
      </View>

      <View style={{ flexDirection: "row" }}>
        <Text style={styles.title}>Latest Grades</Text>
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
      <Text style={styles.title}>Events</Text>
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
    marginRight: 20,
    marginLeft: 5,
  },
  containerAgenda: {
    gap: 15,
  },
});
