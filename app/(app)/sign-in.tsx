import { View, Text } from 'react-native';
import React from 'react';
import { Stack } from 'expo-router';
import { SignInForm } from '@/components/login-form';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignInScreen = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <SignInForm />
    </SafeAreaView>
  );
};

export default SignInScreen;
