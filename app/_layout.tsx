import {
  DarkTheme,
  DefaultTheme,
  SplashScreen,
  Stack,
  ThemeProvider,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { useColorScheme } from '../hooks/use-color-scheme';
import { LoginScreen } from '../src/components/LoginScreen';
import { AuthProvider, useAuth } from '../src/context/AuthContext';

// Stay on the splash screen until the stored session is restored.
SplashScreen.preventAutoHideAsync();

/**
 * Renders the login screen in place of the navigator while signed out, so the
 * first screen after the splash is always the right one, with no redirect.
 */
function RootNavigator() {
  const isDark = useColorScheme() === 'dark';
  const bgColor = isDark ? '#0b0b0d' : '#fff';
  const titleColor = isDark ? '#fff' : '#000';
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) SplashScreen.hide();
  }, [isLoading]);

  if (isLoading) return null;
  if (!isAuthenticated) return <LoginScreen />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="scan-devices"
        options={{
          headerShown: true,
          title: 'Scan for Devices',
          headerStyle: { backgroundColor: bgColor },
          headerTintColor: titleColor,
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
      <Stack.Screen
        name="action/[action]/[deviceId]"
        options={{ animation: 'none' }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const isDark = useColorScheme() === 'dark';

  return (
    // Native headers take their light or dark appearance from this theme.
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <StatusBar style="auto" />
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}
