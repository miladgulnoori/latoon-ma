import React from 'react';
import { Stack } from 'expo-router';
import { THEME } from '@/lib/theme';
import { ArrowBigDown } from 'lucide-react-native';

const AuthLayout = () => {
  return (
    <>
      <Stack screenOptions={{}}>
        <Stack.Screen name="welcome" />
        <Stack.Screen
          name="login"
          options={{
            headerTransparent: true,
            title: '',
            // headerBackIcon: {
            //   type: 'image',
            //   source: require('../../assets/images/react-native-reusables-dark.png'),
            // },
            animation: 'slide_from_right',
          }}
        />
      </Stack>
    </>
  );
};

export default AuthLayout;
