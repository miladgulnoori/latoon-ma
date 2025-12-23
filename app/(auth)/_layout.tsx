import React from 'react';
import { Stack } from 'expo-router';
import ThemeToggle from '@/components/theme-toggle';

const AuthLayout = () => {
  return (
    <>
      <Stack screenOptions={{}}>
        <Stack.Screen
          name="login-screen"
          options={{
            headerTransparent: true,
            title: '',
            headerBackVisible: false,
            // headerBackIcon: {
            //   type: 'image',
            //   source: require('../../assets/images/react-native-reusables-dark.png'),
            // },
            animation: 'slide_from_right',
            headerRight: ThemeToggle,
          }}
        />
        <Stack.Screen
          name="signup-screen"
          options={{
            headerTransparent: true,
            title: '',
            headerBackVisible: false,
            animation: 'ios_from_left',
            headerRight: ThemeToggle,
          }}
        />
      </Stack>
    </>
  );
};

export default AuthLayout;
