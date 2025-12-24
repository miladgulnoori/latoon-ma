import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { authClient } from '@/lib/auth-client';
import { Link, router } from 'expo-router';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 justify-center gap-4 pb-10">
      <Text className="m-auto text-2xl">Profile Screen</Text>
      <Button
        onPress={() => {
          authClient.signOut();
          router.replace('/sign-in');
        }}>
        <Text>LogOut</Text>
      </Button>

      <Link href={'/sign-in'} className="text-center text-blue-300 underline">
        Go To Sign IN
      </Link>
    </SafeAreaView>
  );
}
