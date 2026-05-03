import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type StateStorage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

function getWebStorage() {
  return typeof globalThis.localStorage === "undefined" ? null : globalThis.localStorage;
}

export const localStateStorage: StateStorage = {
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key) => AsyncStorage.removeItem(key)
};

export const secureAuthStorage: StateStorage = {
  getItem: async (key) => {
    const webStorage = Platform.OS === "web" ? getWebStorage() : null;

    if (webStorage) {
      return webStorage.getItem(key);
    }

    const SecureStore = await import("expo-secure-store");
    return SecureStore.getItemAsync(key);
  },
  setItem: async (key, value) => {
    const webStorage = Platform.OS === "web" ? getWebStorage() : null;

    if (webStorage) {
      webStorage.setItem(key, value);
      return;
    }

    const SecureStore = await import("expo-secure-store");
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key) => {
    const webStorage = Platform.OS === "web" ? getWebStorage() : null;

    if (webStorage) {
      webStorage.removeItem(key);
      return;
    }

    const SecureStore = await import("expo-secure-store");
    await SecureStore.deleteItemAsync(key);
  }
};
