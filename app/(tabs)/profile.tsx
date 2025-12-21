import { Text } from '@/components/ui/text';
import api from '@/lib/http';
import axios from 'axios';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  return (
    <SafeAreaView className="flex-1">
      <Text className="m-auto text-2xl">Profile Screen</Text>
    </SafeAreaView>
  );
}
