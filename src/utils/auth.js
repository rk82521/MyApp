import AsyncStorage from "@react-native-async-storage/async-storage";

export const getAuthUser = async () => {
  const data = await AsyncStorage.getItem("AUTH_USER");
  return data ? JSON.parse(data) : null;
};

export const saveAuthUser = async (user) => {
  await AsyncStorage.setItem("AUTH_USER", JSON.stringify(user));
};

export const clearAuthUser = async () => {
  await AsyncStorage.removeItem("AUTH_USER");
};
