import ORSeparator from '@/components/or-separator';
import { SocialButton } from '@/components/social-button';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, router, Stack } from 'expo-router';
import { Chrome, Facebook } from 'lucide-react-native';
import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AuthModal = () => {
  return (
    <View>
      <View className="gap-6 p-4">
        <View>
          <Text className="mb-4 text-center text-xl font-bold">Welcome to Latoon! 👋</Text>
          <Text className="text-center opacity-85">
            Please{' '}
            <Link href={'/sign-in'} className="text-blue-400 underline">
              Sign-In
            </Link>{' '}
            with social or create your{' '}
            <Link href={'/create-account'} className="text-blue-400 underline">
              account
            </Link>{' '}
            to continue.
          </Text>
        </View>

        <ORSeparator />
        <View className="gap-4">
          <SocialButton
            icon={<Icon as={Chrome} size={20} />}
            label="Continue with Google"
            onPress={() => {}}
          />
          <SocialButton
            icon={<Icon as={Facebook} size={20} />}
            label="Continue with Facebook"
            onPress={() => {}}
          />
        </View>
      </View>
    </View>
  );
};

export default AuthModal;
