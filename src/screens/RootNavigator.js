import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';
import { getAuthUser, saveAuthUser, clearAuthUser } from '../utils/auth';

const Stack = createNativeStackNavigator();

export default function RootNavigator({ 
  favorites, 
  onSaveFavorite, 
  history,
  onAddHistory,
  onClearHistory 
}) {

  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const u = await getAuthUser();
      setUser(u);
    })();
  }, []);

  const handleLogin = async (email) => {
    await saveAuthUser({ email });
    setUser({ email });
  };

  const handleLogout = async () => {
    await clearAuthUser();
    setUser(null);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        {!user ? (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
            </Stack.Screen>

            <Stack.Screen name="Signup">
              {(props) => <SignupScreen {...props} onSignup={handleLogin} />}
            </Stack.Screen>
          </>
        ) : (
          <Stack.Screen name="Home">
            {(props) => (
              <HomeScreen
                {...props}
                user={user}
                favorites={favorites}
                onSaveFavorite={onSaveFavorite}
                history={history}
                onAddHistory={onAddHistory}
                onClearHistory={onClearHistory}
                onLogout={handleLogout}   // Logout button
              />
            )}
          </Stack.Screen>
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
