import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import EDTCard from "../../components/EDTCard";
import { Agenda, API_ENDPOINT } from "../../types/api";
import theme from "../../theme";
import Loading from "../../components/Loading";
import { useCredentials, logout } from "../../utils/credentials";
import { Class, DEFAULT_CLASS } from "../../types/class";
import { storeClassEventDetails } from "../../utils/classEventStore";

type AgendaNamesIds = Record<string, string | true>;

const LOADING_TRIES = 10;
const RETRY_DELAY_MS = 250;

export default function AgendaScreen() {
  const [courses, setCourses] = useState<Agenda[] | null>(null);
  const [classes, setClasses] = useState<Class[] | null>(null);
  const [loadingError, setLoadingError] = useState<string | null>(null);

  const [date, setDate] = useState<Date>(new Date());
  const today = new Date();

  const credentials = useCredentials();

  function changeDate(dayOffset: number) {
    // Reset
    setClasses(null);
    setCourses(null);
    // New date
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + dayOffset);
    setDate(newDate);
  }

  function isSetToToday(): boolean {
    return date.toDateString() === today.toDateString();
  }

  async function load_class_info(id: string): Promise<Class | null> {
    if (!credentials) {
      return null;
    }

    try {
      const response = await fetch(`${API_ENDPOINT}/agenda/event/${id}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Token: credentials.token,
        },
      });

      if (!response.ok) {
        await logout();
        return null;
      }

      const data = { ...(await response.json()), id } as Class;
      return data.courseName ? data : null;
    } catch {
      return null;
    }
  }

  async function load_agenda(targetDate: Date, isActive: () => boolean) {
    if (!credentials) {
      return;
    }

    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    const agendaNamesIds: AgendaNamesIds = {};
    const classInfoByTitle = new Map<string, Class>();
    let latestEvents: Agenda[] | null = null;

    setLoadingError(null);

    // Keep trying to load all the events until the limit is reached (security)
    for (let attempt = 0; attempt < LOADING_TRIES; attempt += 1) {
      if (!isActive()) {
        return;
      }

      let events: Agenda[];
      try {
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

        if (response.status === 401 || response.status === 403) {
          await logout();
          return;
        }

        events = (await response.json()) as Agenda[];
      } catch {
        if (attempt < LOADING_TRIES - 1) {
          await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
        continue;
      }

      latestEvents = events;
      const titlesToLoad = new Map<string, string>();
      for (const event of events) {
        if (agendaNamesIds[event.title] !== true) {
          agendaNamesIds[event.title] = event.id;
          titlesToLoad.set(event.title, event.id);
        }
      }

      // Everything is successfully loaded (or nothing needs to be loaded)
      if (titlesToLoad.size === 0) {
        break;
      }

      const loadedClasses = await Promise.all(
        Array.from(titlesToLoad, async ([title, id]) => ({
          title,
          id,
          classInfo: await load_class_info(id),
        })),
      );

      for (const { title, id, classInfo } of loadedClasses) {
        if (classInfo) {
          classInfoByTitle.set(title, classInfo);
          agendaNamesIds[title] = true;
        } else {
          agendaNamesIds[title] = id;
        }
      }

      // Everything is successfully loaded (or nothing needs to be loaded)
      const allLoaded = events.every(
        (event) => agendaNamesIds[event.title] === true,
      );
      if (allLoaded) {
        break;
      }

      if (attempt < LOADING_TRIES - 1) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      }
    }

    if (!isActive()) {
      return;
    }

    if (!latestEvents) {
      setLoadingError("Unable to load the agenda. Please try again later.");
      return;
    }

    const loadedClasses = latestEvents.map((event) => {
      const classInfo = classInfoByTitle.get(event.title);
      return {
        ...(classInfo ?? DEFAULT_CLASS(event.id)),
        start: event.start,
        end: event.end,
      };
    });

    setCourses(latestEvents);
    setClasses(loadedClasses);
  }

  useEffect(() => {
    let cancelled = false;
    setCourses(null);
    setClasses(null);
    setLoadingError(null);

    void load_agenda(date, () => !cancelled);

    return () => {
      cancelled = true;
    };
  }, [credentials, date]);

  if (!credentials) {
    return null;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>Agenda</Text>
      <View style={styles.header}>
        <Pressable
          onPress={() => {
            changeDate(-1);
          }}
        >
          <Image
            source={require("../../../assets/icons/chevron-left.svg")}
            style={styles.arrow}
            tintColor={theme.black}
          />
        </Pressable>
        <Text>{isSetToToday() ? "Today" : date.toDateString()}</Text>
        <Pressable
          onPress={() => {
            changeDate(1);
          }}
        >
          <Image
            source={require("../../../assets/icons/chevron-right.svg")}
            style={styles.arrow}
            tintColor={theme.black}
          />
        </Pressable>
      </View>
      <View style={styles.cardsContainer}>
        {courses === null && !loadingError && <Loading />}
        {loadingError && <Text>{loadingError}</Text>}
        {classes &&
          classes.map((c, i) => {
            const eventDetails = {
              title: courses?.[i]?.title ?? c.courseName,
              subject: c.subject,
              type: c.type,
              rooms: c.rooms,
              teachers: c.teachers,
              students: c.students,
              groups: c.groups,
              courseName: c.courseName,
              module: c.module,
              start: c.start,
              end: c.end,
            };

            return (
              <Pressable
                key={`${c.id}-${i}`}
                onPress={() => {
                  const eventKey = storeClassEventDetails(eventDetails);
                  router.push(`/classEvent/${eventKey}`);
                }}
              >
                <EDTCard c={c} />
              </Pressable>
            );
          })}
        {courses !== null && courses.length === 0 && (
          <Text>You have no courses for that day.</Text>
        )}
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
  arrow: {
    width: 25,
    height: 25,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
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
