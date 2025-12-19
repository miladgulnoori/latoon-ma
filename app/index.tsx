import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Link, Stack } from 'expo-router';
import { MoonStarIcon, StarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { Image, type ImageStyle, View } from 'react-native';

const LOGO = {
  light: require('@/assets/images/react-native-reusables-light.png'),
  dark: require('@/assets/images/react-native-reusables-dark.png'),
  bg: require('@/assets/images/welcome.png'),
};

const SCREEN_OPTIONS = {
  // title: 'React Native Reusables',
  title: '',
  headerTransparent: true,
  // headerRight: () => <ThemeToggle />,
};

const IMAGE_STYLE: ImageStyle = {
  height: 300,
  width: 300,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />

      <View className="flex-1 items-center justify-center gap-6 p-4">
        <Image source={LOGO.bg} resizeMode="contain" className="w-10" style={IMAGE_STYLE} />
        <View className="gap-4">
          <Text className="text-center text-4xl font-semibold">Find What’s Lost</Text>
          <Text className="text-center text-4xl font-semibold">Learn What’s Next</Text>
        </View>
        <View className="mt-20 gap-6">
          <Link href="/(tabs)/home" asChild>
            <Button className="rounded-full" variant={'secondary'} size={'lg'}>
              <Text>Brows Exist Contents</Text>
            </Button>
          </Link>
          <Link href="/(auth)/login" asChild>
            <Button className="rounded-full bg-cyan-500" size={'lg'}>
              <Text>Post Your Content</Text>
            </Button>
          </Link>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
