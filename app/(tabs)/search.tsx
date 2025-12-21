import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';

const SearchTab = () => {
  return (
    <SafeAreaView className="flex-1">
      <Text className="m-auto text-2xl">Search Screen</Text>
    </SafeAreaView>
  );
};

export default SearchTab;

const styles = StyleSheet.create({});
