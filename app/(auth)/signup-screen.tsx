import SignupForm from '@/components/signup-form';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignupScreen = () => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <SignupForm />
    </SafeAreaView>
  );
};

export default SignupScreen;
