import React from 'react';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';

const PostTab = () => {
  return (
    <SafeAreaView className="flex-1">
      <Text className="m-auto text-2xl">Post Screen</Text>
    </SafeAreaView>
  );
};

export default PostTab;
