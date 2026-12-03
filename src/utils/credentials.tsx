import { useSyncExternalStore } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Credentials } from "../types/user";

let credentials: Credentials | null | false = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

async function loadCredentials() {
  try {
    const c = await AsyncStorage.getItem("credentials");
    credentials = c ? (JSON.parse(c) as Credentials) : false;
  } catch {
    credentials = false;
  } finally {
    notifyListeners();
  }
}
loadCredentials();

export async function setCredentials(c: Credentials) {
  credentials = c;
  notifyListeners();
  await AsyncStorage.setItem("credentials", JSON.stringify(c));
}

export async function logout() {
  credentials = false;
  notifyListeners();
  await AsyncStorage.removeItem("credentials");
}

export function useCredentials() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => credentials,
    () => null,
  );
}
