import React from 'react';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';

const SavedTab = () => {
  return (
    <SafeAreaView className="flex-1">
      <Text className="m-auto text-2xl">Saved Items Screen</Text>
    </SafeAreaView>
  );
};

export default SavedTab;
