import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import theme from "../../theme";
import { API_ENDPOINT, Grade } from "../../types/api";
import GradeCard from "../../components/GradeCard";
import { Credentials } from "../../types/user";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Login from "../../components/Login";
import Title from "../../components/Title";

function roundGrade(x: number): number {
  return Math.round((x + Number.EPSILON) * 100) / 100;
}

export default function Grades() {
  const [grade, setGrade] = useState<Grade[]>([]);
  const [classGrade, setClassGrade] = useState<Grade[]>([]);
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

  async function load_class_grade() {
    if (!credentials) {
      return;
    }
    const response = await fetch(`${API_ENDPOINT}/notations/class`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Token: credentials.token,
      },
    });

    const dataClass = await response.json();
    setClassGrade(dataClass);
  }

  useEffect(() => {
    load_class_grade();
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

  let studentGPA = 0;
  if (grade && grade.length > 0) {
    let sum = 0;
    for (const item of grade) {
      sum += Number(item.note);
    }
    studentGPA = roundGrade(sum / grade.length);
  }

  let classGPA = 0;
  if (classGrade && classGrade.length > 0) {
    let sum2 = 0;
    for (const item of classGrade) {
      sum2 += Number(item.note);
    }
    classGPA = roundGrade(sum2 / classGrade.length);
  }

  const semesterCode = grade[0]?.code
    .split("_")
    .find((part) => part.startsWith("S"));
  const semester = semesterCode
    ? `Semester ${semesterCode.slice(1)}`
    : "Semester N/A";
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const academicYear =
    currentMonth >= 9 - 1 // September
      ? `${currentYear}-${currentYear + 1}`
      : `${currentYear - 1}-${currentYear}`;

  return (
    <View style={styles.container}>
      <Title label={`Your Grades`} />

      <View style={styles.row}>
        <View style={styles.chip}>
          <Text style={styles.chipText}>{semester}</Text>
        </View>
        <Text style={styles.year}>{`ISEN ${academicYear}`}</Text>
      </View>

      <View style={styles.average}>
        <Text style={styles.averageLabel}>GPA (Grade Point Average)</Text>
        <Text style={styles.averageValue}>{studentGPA} / 20</Text>
        <View style={styles.separator} />
        <Text style={styles.averageClass}>Class average : {classGPA}</Text>
      </View>

      <Text style={styles.section}>Latest Grades</Text>

      <FlatList
        data={grade}
        renderItem={({ item }) => (
          <GradeCard
            date={item.date}
            name={item.name}
            note={item.note}
            code={item.code}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    paddingHorizontal: 28,
    paddingTop: 50,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  chip: {
    backgroundColor: theme.lightGray,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  chipText: {
    fontSize: 14,
    color: "#1A1A1A",
  },
  year: {
    fontSize: 13,
    color: theme.inactive,
  },
  average: {
    backgroundColor: theme.lightRed,
    borderRadius: 20,
    padding: 20,
    marginBottom: 36,
    shadowColor: theme.black,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  averageLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    color: theme.secondary,
  },
  averageValue: {
    fontSize: 45,
    fontWeight: "500",
    color: theme.secondary,
    marginVertical: 12,
  },
  separator: {
    height: 1,
    backgroundColor: theme.secondary,
    marginBottom: 12,
  },
  averageClass: {
    fontSize: 13,
    color: theme.secondary,
  },
  section: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.black,
    marginBottom: 16,
  },
});
