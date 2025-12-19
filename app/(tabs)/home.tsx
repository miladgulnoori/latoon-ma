import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export default function HomeTab() {
  return (
    <View className="flex-1">
      <Text className="text-2xl font-bold">Expo - Tab 1</Text>
      <View className="my-[30px] w-[80%] border-b" />
      <Text className="p-4">Example below to use gluestack-ui components.</Text>
    </View>
  );
}
