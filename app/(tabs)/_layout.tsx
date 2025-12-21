import { Stack, Tabs } from 'expo-router';
import React from 'react';

import { Icon } from '@/components/ui/icon';
import { THEME } from '@/lib/theme';
import { Bookmark, Home, PlusCircle, Search, User } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Tabs
        screenOptions={{
          tabBarStyle: {
            height: 57,
            boxShadow: 'none',
            shadowColor: 'rgba(73, 23, 23, 0)',
            backgroundColor:
              colorScheme === 'dark' ? THEME.dark.background : THEME.light.background,
          },
          headerShown: false,
        }}>
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Icon as={Home} color={color} size={25} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => <Icon as={Search} color={color} size={25} />,
          }}
        />
        <Tabs.Screen
          name="post"
          options={{
            animation: 'fade',
            title: 'Post',
            tabBarIcon: ({ color }) => (
              <Icon as={PlusCircle} className="" color={color} size={30} />
            ),
          }}
        />
        <Tabs.Screen
          name="saved"
          options={{
            title: 'Saved',
            tabBarIcon: ({ color }) => <Icon as={Bookmark} color={color} size={25} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'profile',
            tabBarIcon: ({ color }) => <Icon as={User} color={color} size={25} />,
          }}
        />
      </Tabs>
    </>
  );
}
