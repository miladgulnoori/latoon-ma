import { Button } from '@/components/ui/button';
import React from 'react';
import { Text } from './ui/text';

type SocialButtonProps = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
};

export function SocialButton({ icon, label, onPress }: SocialButtonProps) {
  return (
    <Button variant="outline" size="lg" className="" onPress={onPress}>
      {icon}
      <Text>{label}</Text>
    </Button>
  );
}
