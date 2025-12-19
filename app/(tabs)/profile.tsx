import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export default function Tab2() {
  return (
    <View className="flex-1">
      <Text role="heading" className="text-2xl font-bold">
        Expo- Tab 2
      </Text>
      <View className="my-[30px] w-[80%] border-b" />
      <Text className="p-4">Example below to use gluestack-ui components.</Text>
    </View>
  );
}
