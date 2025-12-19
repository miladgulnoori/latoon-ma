import React from 'react';
import { Stack, Tabs } from 'expo-router';

import {
  Bookmark,
  Home,
  MessageSquareText,
  PlusCircle,
  Save,
  SaveAll,
  Search,
  User,
} from 'lucide-react-native';
import { Icon } from '@/components/ui/icon';

export default function TabLayout() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Tabs
        screenOptions={{
          tabBarStyle: {
            shadowColor: 'rgba(255, 255, 255, 0)',
            borderTopWidth: 0,
            height: 55,
          },
          headerShown: false,
          headerStyle: {
            shadowColor: 'rgba(255, 255, 255, 0)',
            borderBottomWidth: 0,
            boxShadow: 'none',
          },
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
