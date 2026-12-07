import { StyleSheet, Text, View, FlatList } from "react-native";
import theme from "../../theme";
import { Link } from "expo-router";
import { Image } from "expo-image";
import GradeCard from "../../components/GradeCard";
import { useState, useEffect } from "react";
import { API_ENDPOINT, Grade } from "../../types/api";
import Title from "../../components/Title";
import Loading from "../../components/Loading";
import { useCredentials, logout } from "../../utils/credentials";

export default function Index() {
  const [grade, setGrade] = useState<Grade[] | null>(null);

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

  if (!grade) {
    return <Loading />;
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
    gap: 10,
  },
  title: {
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
