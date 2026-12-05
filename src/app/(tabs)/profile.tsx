import { useState, useEffect } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";

import Title from "../../components/Title";
import Card from "../../components/Card";
import theme from "../../theme";
import { API_ENDPOINT, ProfileInformations } from "../../types/api";
import Loading from "../../components/Loading";
import {
  setCredentials,
  useCredentials,
  logout,
} from "../../utils/credentials";

export default function Profile() {
  const [infos, setInfos] = useState<ProfileInformations | null>(null);

  const credentials = useCredentials();

  async function load_info() {
    if (!credentials) {
      return;
    }
    const response = await fetch(`${API_ENDPOINT}/personal-informations`, {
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
    setInfos(data);
  }

  useEffect(() => {
    load_info();
  }, [credentials]);

  if (!credentials) {
    return null;
  }

  if (infos == null) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Title label={`Hello, ${infos.firstName}`} />
      <Card
        topLeft={`Your informations`}
        topRight={`ISEN`}
        label={`${infos.name} ${infos.firstName}`}
        bottomLeft={`Sex : ${infos.sex}`}
        bottomRight={`Birth : ${infos.birthDate} at ${infos.birthPlace}`}
      />
      <View style={styles.buttons}>
        <Pressable
          style={styles.secondaryButton}
          onPress={async () => {
            await logout();
          }}
        >
          <Text style={styles.secondaryButtonText}>Logout</Text>
        </Pressable>
      </View>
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
  buttons: {
    flex: 1,
    justifyContent: "flex-end",
  },
  secondaryButton: {
    borderRadius: 8,
    borderColor: theme.primary,
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  secondaryButtonText: {
    color: theme.primary,
  },
});
