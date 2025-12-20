import { View, Text } from 'react-native';
import React from 'react';
import { Stack } from 'expo-router';
import { SignInForm } from '@/components/sign-in-form';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="w-full flex-1 items-center justify-center">
        <SignInForm />
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
