import { StyleSheet, Text, View } from "react-native";
import theme from "../../theme";
import { useState, useEffect } from "react";
import Login from "../../components/Login";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Credentials } from "../../types/user";

export default function Agenda() {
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

  return (
    <View style={styles.container}>
      <Text>Your agenda</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
