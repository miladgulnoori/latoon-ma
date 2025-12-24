import { View, Text } from 'react-native';
import React from 'react';
import { Stack } from 'expo-router';
import ThemeToggle from '@/components/theme-toggle';

const AppLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="sign-in"
        options={{
          headerTransparent: true,
          title: '',
          headerBackVisible: false,
          animation: 'slide_from_right',
          headerRight: ThemeToggle,
        }}
      />
      <Stack.Screen
        name="create-account"
        options={{
          headerTransparent: true,
          title: '',
          headerBackVisible: false,
          animation: 'ios_from_left',
          headerRight: ThemeToggle,
        }}
      />
      <Stack.Screen
        name="auth-modal"
        options={{
          presentation: 'formSheet',
          sheetAllowedDetents: [0.5],
          sheetGrabberVisible: true,
          headerBackButtonDisplayMode: 'minimal',
          sheetCornerRadius: 40,
          sheetShouldOverflowTopInset: true,
          contentStyle: {
            marginTop: 30,
            overflow: 'hidden',
          },
          animation: 'slide_from_bottom',
          animationMatchesGesture: true,
        }}
      />
    </Stack>
  );
};

export default AppLayout;
