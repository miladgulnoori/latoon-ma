import React from 'react';
import { View } from 'react-native';
import { Separator } from './ui/separator';
import { Text } from './ui/text';

const ORSeparator = () => {
  return (
    <View className="flex-row items-center">
      <Separator className="flex-1" />
      <Text className="px-4 text-sm text-muted-foreground">or</Text>
      <Separator className="flex-1" />
    </View>
  );
};

export default ORSeparator;
