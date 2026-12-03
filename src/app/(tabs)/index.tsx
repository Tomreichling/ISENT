import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import theme from "../../theme";
import { Link } from "expo-router";
import { Image } from "expo-image";
import GradeCard from "../../components/GradeCard";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_ENDPOINT, Grade } from "../../types/api";
import { Credentials } from "../../types/user";
import Login from "../../components/Login";
import Title from "../../components/Title";

export default function Index() {
  const [grade, setGrade] = useState<Grade[]>([]);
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

  const firstName = credentials.username.split(".")[0];
  const betterFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase(); //We just want to put the first letter to UpperCase with this

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{`Hello ${betterFirstName} !`} </Text>
      <View style={{ flexDirection: "row" }}>
        <Text style={styles.titleGrade}> Latest Grades</Text>
        <Link href="/grades">
          <Image
            source={require("../../../assets/tabsIcon/arrow.svg")}
            style={{ width: 28, height: 28 }}
          />
        </Link>
      </View>
      <FlatList
        data={grade.slice(0, 2)}
        style={styles.list}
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
    gap: 10
  },
  title: {
    fontSize: 33,
    fontWeight: "600",
    color: theme.black,
    paddingLeft: 5,
  },
  titleGrade: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.black,
    marginBottom: 10,
    marginRight: 20,
  },
  list: {
    margin: 20,
  },
});
