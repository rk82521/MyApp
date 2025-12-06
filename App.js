import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';

import { loadFavorites, loadHistory, saveFavorites, saveHistory } from './src/utils/storage';

const Stack = createNativeStackNavigator();

export default function App() {
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    (async () => {
      const fav = await loadFavorites();
      const h = await loadHistory();
      setFavorites(fav || []);
      setHistory(h || []);
    })();
  }, []);

  const onSaveFavorite = async (pair) => {
    const exists = favorites.find(f => f.from === pair.from && f.to === pair.to);
    const next = exists ? favorites : [pair, ...favorites].slice(0, 30);
    setFavorites(next);
    await saveFavorites(next);
  };

  const onAddHistory = async (item) => {
    const next = [item, ...history].slice(0, 200);
    setHistory(next);
    await saveHistory(next);
  };

  const onClearHistory = async () => {
    setHistory([]);
    await saveHistory([]);
  };

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* 👇 First screen user will see */}
        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen
          name="Home"
          children={() =>
            <HomeScreen
              favorites={favorites}
              onSaveFavorite={onSaveFavorite}
              history={history}
              onAddHistory={onAddHistory}
              onClearHistory={onClearHistory}
            />
          }
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
